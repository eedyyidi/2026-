import { Music, Pause, Play, SkipBack, SkipForward, VolumeX } from 'lucide-react';
import {
  type CeremonySegment,
  formatTimecode,
  getTotalDurationSeconds,
} from '../ceremony/timeline';

interface TransportDockProps {
  segments: CeremonySegment[];
  currentSegment: CeremonySegment;
  segmentElapsedSec: number;
  isPlaying: boolean;
  bgmEnabled: boolean;
  bgmVolume: number;
  hasPrevious: boolean;
  hasNext: boolean;
  onTogglePlay: () => void;
  onPrevious: () => void;
  onNext: () => void;
  onSelectSegment: (segmentId: string) => void;
  onToggleBgm: () => void;
  onBgmVolumeChange: (val: number) => void;
}

export function TransportDock({
  segments,
  currentSegment,
  segmentElapsedSec,
  isPlaying,
  bgmEnabled,
  bgmVolume,
  hasPrevious,
  hasNext,
  onTogglePlay,
  onPrevious,
  onNext,
  onSelectSegment,
  onToggleBgm,
  onBgmVolumeChange,
}: TransportDockProps) {
  const totalSec = getTotalDurationSeconds(segments);
  const globalElapsed = Math.min(
    totalSec,
    currentSegment.startSec + segmentElapsedSec
  );

  return (
    <section
      aria-label="颁奖典礼播放控制台"
      className="rounded-xl border border-white/10 bg-[#121217] p-3.5 sm:p-4"
    >
      {/* Multi-segment ceremony progress bar */}
      <div
        className="mb-3 grid grid-cols-[repeat(15,minmax(0,1fr))] gap-1"
        role="group"
        aria-label="流程章节进度"
      >
        {segments.map((seg) => {
          const isCurrent = seg.id === currentSegment.id;
          const isPassed = seg.endSec <= currentSegment.startSec;
          const localFill = isPassed
            ? 1
            : isCurrent
              ? Math.max(0.06, Math.min(1, segmentElapsedSec / seg.durationSec))
              : 0;

          return (
            <button
              key={seg.id}
              type="button"
              onClick={() => onSelectSegment(seg.id)}
              title={seg.label}
              aria-label={`跳转到 ${seg.label}`}
              className="group flex flex-col gap-1 py-1 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e6b84d]"
            >
              <div className="h-2 w-full overflow-hidden rounded-sm bg-white/10">
                <div
                  className={`h-full transition-all duration-150 ${
                    seg.kind === 'speech' ? 'bg-[#e6b84d]' : 'bg-[#d46b5e]'
                  }`}
                  style={{ width: `${localFill * 100}%` }}
                />
              </div>
              <span
                className={`hidden truncate text-[11px] sm:block ${
                  isCurrent
                    ? 'font-semibold text-[#e6b84d]'
                    : 'text-[#8c867c] group-hover:text-[#ded8cc]'
                }`}
              >
                {seg.label}
              </span>
            </button>
          );
        })}
      </div>

      {/* Controls row */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onPrevious}
            disabled={!hasPrevious}
            aria-label="上一环节"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-[#f5f2eb] transition-colors hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e6b84d]"
          >
            <SkipBack className="h-4 w-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={onTogglePlay}
            aria-label={isPlaying ? '暂停播放' : '继续播放'}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#e6b84d] px-4 py-2 text-xs font-bold text-[#14110a] transition-colors hover:bg-[#f0c766] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e6b84d] whitespace-nowrap sm:text-sm"
          >
            {isPlaying ? (
              <Pause className="h-4 w-4 fill-current" aria-hidden="true" />
            ) : (
              <Play className="h-4 w-4 fill-current" aria-hidden="true" />
            )}
            <span>{isPlaying ? '暂停' : '播放'}</span>
          </button>

          <button
            type="button"
            onClick={onNext}
            disabled={!hasNext}
            aria-label="下一环节"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-[#f5f2eb] transition-colors hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e6b84d]"
          >
            <SkipForward className="h-4 w-4" aria-hidden="true" />
          </button>

          <div className="ml-1 flex items-center gap-2 text-xs text-[#b5aea2] whitespace-nowrap sm:ml-2 sm:text-sm">
            <span className="font-medium text-[#f5f2eb]">{currentSegment.label}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono-tabular text-[#d0c9bd]">
              {formatTimecode(globalElapsed)} / {formatTimecode(totalSec)}
            </span>
          </div>
        </div>

        {/* School Award Ceremony BGM Controls */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onToggleBgm}
            aria-label={bgmEnabled ? '关闭颁奖背景音乐' : '开启颁奖背景音乐'}
            className={`inline-flex min-h-[40px] items-center gap-2 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e6b84d] whitespace-nowrap ${
              bgmEnabled
                ? 'border-[#e6b84d]/35 bg-[#e6b84d]/10 text-[#ffe6a3]'
                : 'border-white/10 bg-white/5 text-[#9c968b]'
            }`}
          >
            {bgmEnabled ? (
              <Music className="h-3.5 w-3.5 text-[#e6b84d]" aria-hidden="true" />
            ) : (
              <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
            )}
            <span>{bgmEnabled ? '颁奖进行曲 BGM' : 'BGM 已关闭'}</span>
          </button>

          <label className="hidden items-center gap-2 text-xs text-[#a8a196] sm:flex">
            <span className="whitespace-nowrap">配乐音量</span>
            <input
              type="range"
              min={0}
              max={1}
              step={0.05}
              value={bgmVolume}
              onChange={(e) => onBgmVolumeChange(Number(e.target.value))}
              aria-label="颁奖背景音乐音量"
              className="h-1.5 w-20 cursor-pointer accent-[#e6b84d]"
            />
          </label>

          {currentSegment.kind === 'speech' && bgmEnabled && (
            <span className="hidden text-xs text-[#9e978b] md:inline whitespace-nowrap">
              感言时配乐已自动压低
            </span>
          )}
        </div>
      </div>
    </section>
  );
}
