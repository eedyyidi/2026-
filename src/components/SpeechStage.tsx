import { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { type AwardItem } from '../ceremony/data';

interface SpeechStageProps {
  award: AwardItem;
  isPlaying: boolean;
  seekToSec: number | null;
  onConsumeSeek: () => void;
  onTimeUpdate: (currentSec: number) => void;
  onEnded: () => void;
  onPlayStateSync: (playing: boolean) => void;
}

export function SpeechStage({
  award,
  isPlaying,
  seekToSec,
  onConsumeSeek,
  onTimeUpdate,
  onEnded,
  onPlayStateSync,
}: SpeechStageProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [videoMuted, setVideoMuted] = useState(false);

  // Load new video source whenever award changes
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.currentTime = 0;
    if (isPlaying) {
      const p = video.play();
      if (p) {
        p.catch(() => {
          // If autoplay with audio is blocked, wait cleanly for user play click
          onPlayStateSync(false);
        });
      }
    }
  }, [award.videoSrc]);

  // Sync play/pause state
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (isPlaying && video.paused) {
      const p = video.play();
      if (p) {
        p.catch(() => {
          onPlayStateSync(false);
        });
      }
    } else if (!isPlaying && !video.paused) {
      video.pause();
    }
  }, [isPlaying, onPlayStateSync]);

  // Handle timeline seek requests inside this video
  useEffect(() => {
    const video = videoRef.current;
    if (!video || seekToSec === null) return;
    video.currentTime = Math.max(0, Math.min(award.videoDurationSec, seekToSec));
    onConsumeSeek();
  }, [seekToSec, award.videoDurationSec, onConsumeSeek]);

  const honoreeLine = award.honorees
    .map((h) => (typeof h.votes === 'number' ? `${h.name} (${h.votes}票)` : h.name))
    .join(' · ');

  const isPortrait = award.videoOrientation === 'portrait';

  return (
    <div
      data-testid={`speech-stage-${award.id}`}
      className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#050507]"
    >
      {/* Subtle theatrical framing for portrait (9:16) speech video */}
      {isPortrait && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 65% 80% at 50% 50%, rgba(200, 30, 43, 0.22), rgba(230, 184, 77, 0.1) 45%, rgba(5, 5, 7, 0.98) 85%)',
          }}
        />
      )}

      {isPortrait && (
        <div className="pointer-events-none absolute left-8 top-1/2 hidden -translate-y-1/2 flex-col gap-2 text-left lg:flex">
          <span className="font-mono-tabular text-xs tracking-widest text-[#e6b84d]">
            GRAND FINALE · 压轴大奖
          </span>
          <span className="font-display text-2xl font-bold text-[#fff7e2]">
            {award.rankLabel}
          </span>
          <span className="text-base font-medium text-[#d6d0c4]">
            {award.honorees[0].name}
          </span>
        </div>
      )}

      <video
        ref={videoRef}
        src={award.videoSrc}
        muted={videoMuted}
        playsInline
        preload="auto"
        onTimeUpdate={(e) => onTimeUpdate(e.currentTarget.currentTime)}
        onEnded={onEnded}
        onClick={() => onPlayStateSync(!isPlaying)}
        className={
          isPortrait
            ? 'relative z-10 h-full w-auto max-w-full cursor-pointer object-contain shadow-2xl shadow-black'
            : 'relative z-10 h-full w-full cursor-pointer object-contain'
        }
      />

      {/* Broadcast Lower-Third Overlay */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 bg-gradient-to-t from-black/85 via-black/45 to-transparent px-5 pb-4 pt-12 sm:px-7 sm:pb-5">
        <div className="flex items-end justify-between gap-4">
          <div className="min-w-0">
            <div className="flex items-center gap-2.5 text-xs font-semibold tracking-wide text-[#e6b84d] sm:text-sm">
              <span>{award.rankLabel}</span>
              <span aria-hidden="true">·</span>
              <span>获奖感言</span>
            </div>
            <p className="font-display mt-0.5 truncate text-lg font-bold text-[#fff9ec] sm:text-2xl">
              {honoreeLine}
            </p>
          </div>

          <button
            type="button"
            onClick={() => setVideoMuted((m) => !m)}
            aria-label={videoMuted ? '取消原声静音' : '静音视频原声'}
            className="pointer-events-auto inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-white/15 bg-black/55 px-3 py-1.5 text-xs font-medium text-[#f5f2eb] transition-colors hover:bg-black/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e6b84d] whitespace-nowrap shrink-0"
          >
            {videoMuted ? (
              <VolumeX className="h-4 w-4 text-[#ff8f8f]" aria-hidden="true" />
            ) : (
              <Volume2 className="h-4 w-4 text-[#e6b84d]" aria-hidden="true" />
            )}
            <span>{videoMuted ? '原声已静音' : '感言原声'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
