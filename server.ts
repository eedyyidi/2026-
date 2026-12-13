import { execFile } from 'node:child_process';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { promisify } from 'node:util';
import express from 'express';
import { createServer as createViteServer } from 'vite';
import {
  AWARDS,
  BOARDS_DURATION_SEC,
  CEREMONY_TITLE,
  COVER_DURATION_SEC,
  ENDING_DURATION_SEC,
  FINALE_DURATION_SEC,
  RECORDS_DURATION_SEC,
  ROSTER_DURATION_SEC,
  RULES_DURATION_SEC,
  type AwardItem,
} from './src/ceremony/data.ts';

const execFileAsync = promisify(execFile);

interface ExportSlidesPayload {
  slides?: {
    cover?: string;
    rules?: string;
    boards?: string;
    intros?: Record<string, string>;
    finale?: string;
    roster?: string;
    records?: string;
    ending?: string;
  };
}

function decodeImageDataUrl(dataUrl: string): { ext: 'png' | 'jpg'; buffer: Buffer } {
  const match = /^data:image\/(png|jpeg);base64,(.+)$/.exec(dataUrl);
  if (!match) {
    throw new Error('Invalid image data URL');
  }
  return {
    ext: match[1] === 'jpeg' ? 'jpg' : 'png',
    buffer: Buffer.from(match[2], 'base64'),
  };
}

async function runFfmpeg(args: string[]): Promise<void> {
  await execFileAsync('ffmpeg', args, { maxBuffer: 25 * 1024 * 1024 });
}

async function renderSlideSegment(params: {
  imagePath: string;
  bgmPath: string;
  bgmOffsetSec: number;
  durationSec: number;
  outPath: string;
}): Promise<void> {
  const { imagePath, bgmPath, bgmOffsetSec, durationSec, outPath } = params;
  const fadeOutStart = Math.max(0.2, durationSec - 0.5);
  await runFfmpeg([
    '-y',
    '-loop',
    '1',
    '-framerate',
    '30',
    '-t',
    String(durationSec),
    '-i',
    imagePath,
    '-stream_loop',
    '-1',
    '-ss',
    String(bgmOffsetSec),
    '-t',
    String(durationSec),
    '-i',
    bgmPath,
    '-filter_complex',
    `[0:v]scale=1280:720,setsar=1,fps=30,fade=t=in:st=0:d=0.45,fade=t=out:st=${fadeOutStart}:d=0.45,format=yuv420p[v];[1:a]aresample=44100,aformat=channel_layouts=stereo,volume=0.85,afade=t=in:st=0:d=0.35,afade=t=out:st=${fadeOutStart}:d=0.35[a]`,
    '-map',
    '[v]',
    '-map',
    '[a]',
    '-c:v',
    'libx264',
    '-profile:v',
    'main',
    '-level',
    '4.0',
    '-preset',
    'ultrafast',
    '-crf',
    '24',
    '-maxrate',
    '900k',
    '-bufsize',
    '1800k',
    '-g',
    '60',
    '-keyint_min',
    '60',
    '-sc_threshold',
    '0',
    '-c:a',
    'aac',
    '-b:a',
    '128k',
    '-ar',
    '44100',
    '-ac',
    '2',
    '-f',
    'mpegts',
    '-shortest',
    outPath,
  ]);
}

async function renderSpeechSegment(params: {
  videoPath: string;
  bgmPath: string;
  bgmOffsetSec: number;
  durationSec: number;
  orientation: 'landscape' | 'portrait';
  outPath: string;
}): Promise<void> {
  const { videoPath, bgmPath, bgmOffsetSec, durationSec, orientation, outPath } = params;
  const vFilter =
    orientation === 'portrait'
      ? '[0:v]split[bg][fg];[bg]scale=1280:720:force_original_aspect_ratio=increase,crop=1280:720,boxblur=25:2,eq=brightness=-0.35[bg2];[fg]scale=-1:720[fg2];[bg2][fg2]overlay=(W-w)/2:(H-h)/2,setsar=1,fps=30,format=yuv420p[v]'
      : '[0:v]scale=1280:720:force_original_aspect_ratio=decrease,pad=1280:720:(ow-iw)/2:(oh-ih)/2:color=#070709,setsar=1,fps=30,format=yuv420p[v]';

  await runFfmpeg([
    '-y',
    '-i',
    videoPath,
    '-stream_loop',
    '-1',
    '-ss',
    String(bgmOffsetSec),
    '-t',
    String(durationSec + 1),
    '-i',
    bgmPath,
    '-filter_complex',
    `${vFilter};[0:a]aresample=44100,aformat=channel_layouts=stereo,volume=1.15[speech];[1:a]aresample=44100,aformat=channel_layouts=stereo,volume=0.14[bgm];[speech][bgm]amix=inputs=2:duration=first:dropout_transition=1,volume=1.4[a]`,
    '-map',
    '[v]',
    '-map',
    '[a]',
    '-c:v',
    'libx264',
    '-profile:v',
    'main',
    '-level',
    '4.0',
    '-preset',
    'veryfast',
    '-crf',
    '24',
    '-maxrate',
    '900k',
    '-bufsize',
    '1800k',
    '-g',
    '60',
    '-keyint_min',
    '60',
    '-sc_threshold',
    '0',
    '-c:a',
    'aac',
    '-b:a',
    '128k',
    '-ar',
    '44100',
    '-ac',
    '2',
    '-f',
    'mpegts',
    '-shortest',
    outPath,
  ]);
}

const SPEECH_CACHE_DIR = path.join(os.tmpdir(), 'ceremony-speech-cache-v2');
const speechCacheInFlight = new Map<string, Promise<string>>();

function computeSpeechBgmOffset(awardIndex: number): number {
  let cursor = COVER_DURATION_SEC + RULES_DURATION_SEC + BOARDS_DURATION_SEC;
  for (let i = 0; i <= awardIndex; i++) {
    cursor += AWARDS[i].introDurationSec;
    if (i < awardIndex) {
      cursor += AWARDS[i].videoDurationSec;
    }
  }
  return Number((cursor % 42).toFixed(2));
}

async function getOrBuildSpeechTs(params: {
  award: AwardItem;
  awardIndex: number;
  publicDir: string;
  bgmPath: string;
}): Promise<string> {
  const { award, awardIndex, publicDir, bgmPath } = params;
  const cachedPath = path.join(SPEECH_CACHE_DIR, `${award.id}.ts`);

  const existing = speechCacheInFlight.get(award.id);
  if (existing) return existing;

  const job = (async () => {
    await fs.mkdir(SPEECH_CACHE_DIR, { recursive: true });
    try {
      const stat = await fs.stat(cachedPath);
      if (stat.size > 50_000) return cachedPath;
    } catch {
      // Cache miss, encode below
    }

    const tmpOut = path.join(SPEECH_CACHE_DIR, `${award.id}.tmp.${Date.now()}.ts`);
    const speechInput = path.join(publicDir, award.videoSrc.replace(/^\//, ''));
    await renderSpeechSegment({
      videoPath: speechInput,
      bgmPath,
      bgmOffsetSec: computeSpeechBgmOffset(awardIndex),
      durationSec: award.videoDurationSec,
      orientation: award.videoOrientation,
      outPath: tmpOut,
    });
    await fs.rename(tmpOut, cachedPath);
    return cachedPath;
  })();

  speechCacheInFlight.set(award.id, job);
  try {
    return await job;
  } finally {
    speechCacheInFlight.delete(award.id);
  }
}

async function prewarmSpeechSegments(publicDir: string) {
  const bgmPath = path.join(publicDir, 'assets', 'award_bgm.mp3');
  for (let i = 0; i < AWARDS.length; i++) {
    try {
      await getOrBuildSpeechTs({
        award: AWARDS[i],
        awardIndex: i,
        publicDir,
        bgmPath,
      });
    } catch (err) {
      console.error('Speech prewarm skipped for', AWARDS[i].id, err);
    }
  }
}

async function createServer() {
  const app = express();
  const rootDir = process.cwd();
  const publicDir = path.join(rootDir, 'public');
  const distDir = path.join(rootDir, 'dist');

  app.use(express.json({ limit: '35mb' }));

  app.post('/api/export-video', async (req, res) => {
    const body = req.body as ExportSlidesPayload;
    const slides = body?.slides;
    if (!slides?.cover || !slides?.finale || !slides?.intros) {
      res.status(400).json({ error: '缺少封面或介绍卡片渲染数据。' });
      return;
    }

    const workDir = await fs.mkdtemp(path.join(os.tmpdir(), 'ceremony-export-'));
    const bgmPath = path.join(publicDir, 'assets', 'award_bgm.mp3');

    try {
      interface SlideTask {
        order: number;
        key: string;
        dataUrl: string;
        bgmOffsetSec: number;
        durationSec: number;
      }

      const slideTasks: SlideTask[] = [];
      const speechOrderMap = new Map<number, number>();
      let bgmCursor = 0;
      let orderCounter = 0;

      const pushSlide = (key: string, dataUrl: string | undefined, durationSec: number) => {
        if (!dataUrl) return;
        slideTasks.push({
          order: orderCounter++,
          key,
          dataUrl,
          bgmOffsetSec: Number((bgmCursor % 42).toFixed(2)),
          durationSec,
        });
        bgmCursor += durationSec;
      };

      // 1. Cover -> Rules -> Boards
      pushSlide('00-cover', slides.cover, COVER_DURATION_SEC);
      pushSlide('00b-rules', slides.rules, RULES_DURATION_SEC);
      pushSlide('00c-boards', slides.boards, BOARDS_DURATION_SEC);

      // 2. Each award: intro slide -> cached speech TS
      for (let i = 0; i < AWARDS.length; i++) {
        const award = AWARDS[i];
        const introDataUrl = slides.intros[award.id];
        if (!introDataUrl) {
          throw new Error(`Missing intro slide for ${award.id}`);
        }
        pushSlide(`${i + 1}a-intro`, introDataUrl, award.introDurationSec);
        speechOrderMap.set(i, orderCounter++);
        bgmCursor += award.videoDurationSec;
      }

      // 3. Finale -> Roster -> Records -> Ending Cover
      pushSlide('96-finale', slides.finale, FINALE_DURATION_SEC);
      pushSlide('97-roster', slides.roster, ROSTER_DURATION_SEC);
      pushSlide('98-records', slides.records, RECORDS_DURATION_SEC);
      pushSlide('99-ending', slides.ending, ENDING_DURATION_SEC);

      const orderedParts = new Array<string>(orderCounter);

      // Encode static slides in bounded batches of 3 for speed without memory spikes
      for (let i = 0; i < slideTasks.length; i += 3) {
        const batch = slideTasks.slice(i, i + 3);
        await Promise.all(
          batch.map(async (task) => {
            const { ext, buffer } = decodeImageDataUrl(task.dataUrl);
            const imagePath = path.join(workDir, `${task.key}.${ext}`);
            const tsPath = path.join(workDir, `${task.key}.ts`);
            await fs.writeFile(imagePath, buffer);
            await renderSlideSegment({
              imagePath,
              bgmPath,
              bgmOffsetSec: task.bgmOffsetSec,
              durationSec: task.durationSec,
              outPath: tsPath,
            });
            orderedParts[task.order] = tsPath;
          })
        );
      }

      // Fetch/build the 4 cached speech TS segments
      for (let i = 0; i < AWARDS.length; i++) {
        const tsPath = await getOrBuildSpeechTs({
          award: AWARDS[i],
          awardIndex: i,
          publicDir,
          bgmPath,
        });
        const slot = speechOrderMap.get(i)!;
        orderedParts[slot] = tsPath;
      }

      // 4. Concatenate MPEG-TS segments and remux cleanly into standard MP4
      const concatListPath = path.join(workDir, 'concat.txt');
      await fs.writeFile(
        concatListPath,
        orderedParts.map((p) => `file '${p.replace(/'/g, "'\\''")}'`).join('\n')
      );
      const finalMp4 = path.join(workDir, 'ceremony-final.mp4');
      await runFfmpeg([
        '-y',
        '-f',
        'concat',
        '-safe',
        '0',
        '-i',
        concatListPath,
        '-c',
        'copy',
        '-bsf:a',
        'aac_adtstoasc',
        '-movflags',
        '+faststart',
        finalMp4,
      ]);

      const encodedName = encodeURIComponent(`${CEREMONY_TITLE}.mp4`);
      res.setHeader('Content-Type', 'video/mp4');
      res.setHeader(
        'Content-Disposition',
        `attachment; filename="award-ceremony-2026.mp4"; filename*=UTF-8''${encodedName}`
      );
      const data = await fs.readFile(finalMp4);
      res.send(data);
    } catch (error) {
      const msg = error instanceof Error ? error.message : 'Unknown ffmpeg error';
      console.error('Export failed:', msg);
      res.status(500).json({ error: msg });
    } finally {
      await fs.rm(workDir, { recursive: true, force: true }).catch(() => {});
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(publicDir));
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  const port = Number(process.env.PORT || 3000);
  app.listen(port, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${port}`);
    void prewarmSpeechSegments(publicDir);
  });
}

createServer().catch((err) => {
  console.error(err);
  process.exit(1);
});
