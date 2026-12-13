import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  CEREMONY_BGM_SRC,
  CEREMONY_TITLE,
  MATCH_RECORDS,
  SCRIPT_BOARDS,
  type AwardRankKey,
  type GalleryImageItem,
} from './ceremony/data';
import { generateExportSlides } from './ceremony/slideRenderer';
import {
  buildCeremonyTimeline,
  computeBgmGain,
  getAwardIntroSegmentId,
  getNextSegment,
  getPreviousSegment,
} from './ceremony/timeline';
import { CoverStage } from './components/CoverStage';
import { EndingStage } from './components/EndingStage';
import { FinaleStage } from './components/FinaleStage';
import { GalleryStage } from './components/GalleryStage';
import { HonorDirectory } from './components/HonorDirectory';
import { IntroStage } from './components/IntroStage';
import { LightboxModal } from './components/LightboxModal';
import { PreCeremonySection } from './components/PreCeremonySection';
import { RecordsSection } from './components/RecordsSection';
import { RosterSection } from './components/RosterSection';
import { RosterStage } from './components/RosterStage';
import { RulesStage } from './components/RulesStage';
import { SpeechStage } from './components/SpeechStage';
import { TopBar } from './components/TopBar';
import { TransportDock } from './components/TransportDock';

export default function App() {
  const segments = useMemo(() => buildCeremonyTimeline(), []);

  const initialAutoStart = useMemo(() => {
    if (typeof window === 'undefined') return false;
    return new URLSearchParams(window.location.search).get('autostart') === '1';
  }, []);

  const [currentSegmentId, setCurrentSegmentId] = useState<string>(() =>
    initialAutoStart ? 'rules' : 'cover'
  );
  const [isPlaying, setIsPlaying] = useState<boolean>(initialAutoStart);
  const [segmentElapsedSec, setSegmentElapsedSec] = useState<number>(0);
  const [seekToSec, setSeekToSec] = useState<number | null>(null);
  const [bgmEnabled, setBgmEnabled] = useState<boolean>(true);
  const [bgmVolume, setBgmVolume] = useState<number>(0.75);
  const [isExporting, setIsExporting] = useState<boolean>(false);
  const [exportMessage, setExportMessage] = useState<string | null>(null);
  const [lightboxItem, setLightboxItem] = useState<GalleryImageItem | null>(null);

  const bgmAudioRef = useRef<HTMLAudioElement | null>(null);

  const currentSegment = useMemo(
    () => segments.find((s) => s.id === currentSegmentId) ?? segments[0],
    [segments, currentSegmentId]
  );

  const nextSegment = useMemo(
    () => getNextSegment(segments, currentSegment.id),
    [segments, currentSegment.id]
  );
  const previousSegment = useMemo(
    () => getPreviousSegment(segments, currentSegment.id),
    [segments, currentSegment.id]
  );

  const jumpToSegment = useCallback(
    (segmentId: string, autoPlay = true) => {
      setCurrentSegmentId(segmentId);
      setSegmentElapsedSec(0);
      setSeekToSec(null);
      setIsPlaying(autoPlay);
    },
    []
  );

  const handleStartCeremony = useCallback(() => {
    if (currentSegment.id === 'cover') {
      jumpToSegment('rules', true);
    } else {
      setIsPlaying(true);
    }
  }, [currentSegment.id, jumpToSegment]);

  const handleSelectAward = useCallback(
    (awardId: AwardRankKey) => {
      jumpToSegment(getAwardIntroSegmentId(awardId), true);
    },
    [jumpToSegment]
  );

  const advanceToNext = useCallback(() => {
    if (nextSegment) {
      jumpToSegment(nextSegment.id, true);
    } else {
      setIsPlaying(false);
    }
  }, [nextSegment, jumpToSegment]);

  // Timed auto-advance for non-video stages
  useEffect(() => {
    if (!isPlaying || currentSegment.kind === 'speech') return;

    let lastTs = performance.now();
    const timer = window.setInterval(() => {
      const now = performance.now();
      const delta = (now - lastTs) / 1000;
      lastTs = now;

      setSegmentElapsedSec((prev) => {
        const next = prev + delta;
        if (next >= currentSegment.durationSec) {
          window.clearInterval(timer);
          if (currentSegment.kind === 'ending') {
            setIsPlaying(false);
            return currentSegment.durationSec;
          }
          advanceToNext();
          return 0;
        }
        return next;
      });
    }, 100);

    return () => window.clearInterval(timer);
  }, [isPlaying, currentSegment, advanceToNext]);

  // Keep school award ceremony BGM synchronized with play state & automatic ducking
  useEffect(() => {
    const audio = bgmAudioRef.current;
    if (!audio) return;

    const targetVol = computeBgmGain({
      segmentKind: currentSegment.kind,
      baseVolume: bgmVolume,
      bgmEnabled,
      isPlaying,
    });

    audio.volume = targetVol;

    if (targetVol > 0 && isPlaying) {
      if (audio.paused) {
        const playPromise = audio.play();
        if (playPromise) {
          playPromise.catch(() => {
            // Browser autoplay policy until first interaction
          });
        }
      }
    } else if (!isPlaying || !bgmEnabled) {
      if (!audio.paused) {
        audio.pause();
      }
    }
  }, [currentSegment.kind, bgmVolume, bgmEnabled, isPlaying]);

  const handleExportVideo = useCallback(async () => {
    if (isExporting) return;
    setIsExporting(true);
    setExportMessage('正在渲染全部画面并合成完整 MP4，请稍候...');

    try {
      const slides = await generateExportSlides();
      const response = await fetch('/api/export-video', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ slides }),
      });

      if (!response.ok) {
        const errPayload = await response.json().catch(() => ({}));
        throw new Error(errPayload.error || '视频合成失败，请稍后重试');
      }

      const contentType = response.headers.get('content-type') || '';
      if (!contentType.includes('video/mp4')) {
        throw new Error('服务器返回的不是有效的 MP4 视频流，请重试');
      }

      const blob = await response.blob();
      if (blob.size < 100000) {
        throw new Error('导出的视频文件异常偏小，请重试');
      }
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `${CEREMONY_TITLE}.mp4`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 10000);
      setExportMessage('完整表彰视频 MP4 已合成并开始下载！');
    } catch (err) {
      const msg = err instanceof Error ? err.message : '视频导出发生未知错误';
      setExportMessage(`导出失败：${msg}`);
    } finally {
      setIsExporting(false);
    }
  }, [isExporting]);

  return (
    <div className="min-h-screen bg-[#09090b] text-[#f5f2eb]">
      <audio ref={bgmAudioRef} src={CEREMONY_BGM_SRC} loop preload="auto" />

      <TopBar
        activeAwardId={currentSegment.award?.id}
        onSelectCover={() => jumpToSegment('cover', false)}
        onSelectAward={handleSelectAward}
        onExportVideo={handleExportVideo}
        isExporting={isExporting}
      />

      <main
        data-state={isPlaying ? 'playing' : 'paused'}
        data-segment={currentSegment.id}
        className="mx-auto flex max-w-6xl flex-col gap-5 px-4 py-5 sm:px-6 sm:py-7"
      >
        {exportMessage && (
          <div
            role="status"
            className="flex items-center justify-between gap-4 rounded-lg border border-[#e6b84d]/35 bg-[#17140d] px-4 py-2.5 text-xs text-[#f6deb0] sm:text-sm"
          >
            <span>{exportMessage}</span>
            {!isExporting && (
              <button
                type="button"
                onClick={() => setExportMessage(null)}
                className="text-xs text-[#e6b84d] underline underline-offset-4 hover:text-[#fff1c9]"
              >
                关闭提示
              </button>
            )}
          </div>
        )}

        {/* Primary 16:9 Cinema Stage */}
        <section
          aria-label="颁奖盛典主舞台"
          className="relative min-h-[380px] w-full overflow-hidden rounded-2xl border border-white/12 bg-[#070709] shadow-2xl shadow-black/70 sm:aspect-video sm:min-h-0"
        >
          {currentSegment.kind === 'cover' && (
            <CoverStage
              onStartCeremony={handleStartCeremony}
              isPlaying={isPlaying}
              coverCountdownSec={
                isPlaying
                  ? currentSegment.durationSec - segmentElapsedSec
                  : undefined
              }
            />
          )}

          {currentSegment.kind === 'rules' && (
            <RulesStage
              remainingSec={currentSegment.durationSec - segmentElapsedSec}
              progressRatio={segmentElapsedSec / currentSegment.durationSec}
              onProceed={() => jumpToSegment('boards', true)}
            />
          )}

          {currentSegment.kind === 'boards' && (
            <GalleryStage
              testId="boards-stage"
              eyebrow="SCRIPT BOARDS · 四局比赛板子"
              title="本届病友赛 · 比赛板子"
              nextLabel="即将进入冠军颁奖环节"
              nextButtonText="进入冠军颁奖"
              items={SCRIPT_BOARDS}
              remainingSec={currentSegment.durationSec - segmentElapsedSec}
              progressRatio={segmentElapsedSec / currentSegment.durationSec}
              onProceed={() => jumpToSegment('champion-intro', true)}
              onOpenLightbox={setLightboxItem}
            />
          )}

          {currentSegment.kind === 'intro' && currentSegment.award && (
            <IntroStage
              award={currentSegment.award}
              remainingSec={currentSegment.durationSec - segmentElapsedSec}
              progressRatio={segmentElapsedSec / currentSegment.durationSec}
              onProceedToSpeech={() =>
                jumpToSegment(`${currentSegment.award!.id}-speech`, true)
              }
            />
          )}

          {currentSegment.kind === 'speech' && currentSegment.award && (
            <SpeechStage
              award={currentSegment.award}
              isPlaying={isPlaying}
              seekToSec={seekToSec}
              onConsumeSeek={() => setSeekToSec(null)}
              onTimeUpdate={setSegmentElapsedSec}
              onEnded={advanceToNext}
              onPlayStateSync={setIsPlaying}
            />
          )}

          {currentSegment.kind === 'finale' && (
            <FinaleStage
              onReplay={() => jumpToSegment('cover', true)}
              onSelectAward={handleSelectAward}
              onExportVideo={handleExportVideo}
              isExporting={isExporting}
            />
          )}

          {currentSegment.kind === 'roster' && (
            <RosterStage
              onReplay={() => jumpToSegment('cover', true)}
              onExportVideo={handleExportVideo}
              isExporting={isExporting}
            />
          )}

          {currentSegment.kind === 'records' && (
            <GalleryStage
              testId="records-stage"
              eyebrow="MATCH RECORDS · 四局魔典复盘"
              title="本届病友赛 · 比赛记录"
              nextLabel="即将进入闭幕结束封面"
              nextButtonText="前往结束封面"
              items={MATCH_RECORDS}
              remainingSec={currentSegment.durationSec - segmentElapsedSec}
              progressRatio={segmentElapsedSec / currentSegment.durationSec}
              onProceed={() => jumpToSegment('ending', true)}
              onOpenLightbox={setLightboxItem}
            />
          )}

          {currentSegment.kind === 'ending' && (
            <EndingStage
              onReplay={() => jumpToSegment('cover', true)}
              onExportVideo={handleExportVideo}
              isExporting={isExporting}
            />
          )}
        </section>

        {/* Transport & School Award Music Controls */}
        <TransportDock
          segments={segments}
          currentSegment={currentSegment}
          segmentElapsedSec={segmentElapsedSec}
          isPlaying={isPlaying}
          bgmEnabled={bgmEnabled}
          bgmVolume={bgmVolume}
          hasPrevious={Boolean(previousSegment)}
          hasNext={Boolean(nextSegment)}
          onTogglePlay={() => setIsPlaying((p) => !p)}
          onPrevious={() => {
            if (previousSegment) jumpToSegment(previousSegment.id, true);
          }}
          onNext={() => {
            if (nextSegment) jumpToSegment(nextSegment.id, true);
          }}
          onSelectSegment={(segId) => jumpToSegment(segId, true)}
          onToggleBgm={() => setBgmEnabled((e) => !e)}
          onBgmVolumeChange={setBgmVolume}
        />

        {/* Rules & 4 Script Boards (before Champion details) */}
        <PreCeremonySection onOpenLightbox={setLightboxItem} />

        {/* Complete 4-Award Honor Directory */}
        <HonorDirectory
          activeAwardId={currentSegment.award?.id}
          onSelectAward={handleSelectAward}
        />

        {/* Complete Participant Roster + Acknowledgements */}
        <RosterSection />

        {/* 4 Match Grimoire Records */}
        <RecordsSection onOpenLightbox={setLightboxItem} />
      </main>

      <footer className="mt-6 border-t border-white/8 py-5 text-center text-xs text-[#7e786e]">
        {CEREMONY_TITLE} · 2026年病友赛荣誉记录 · 北语主楼513
      </footer>

      <LightboxModal item={lightboxItem} onClose={() => setLightboxItem(null)} />
    </div>
  );
}
