import { Download, RotateCcw } from 'lucide-react';
import { CEREMONY_TITLE } from '../ceremony/data';

interface EndingStageProps {
  onReplay: () => void;
  onExportVideo: () => void;
  isExporting: boolean;
}

export function EndingStage({
  onReplay,
  onExportVideo,
  isExporting,
}: EndingStageProps) {
  return (
    <div
      data-testid="ending-stage"
      className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-[#0b0a0e] px-6 py-8 text-center sm:px-12"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 68% 58% at 50% 24%, rgba(230, 184, 77, 0.24), rgba(200, 30, 43, 0.12) 48%, rgba(9, 9, 11, 0.97) 85%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 rounded-xl border border-[#e6b84d]/28 sm:inset-6"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-6 rounded-lg border border-white/8 sm:inset-8"
      />

      <div className="relative z-10 flex max-w-3xl flex-col items-center">
        <p className="font-mono-tabular mb-2 text-xs tracking-[0.26em] text-[#e6b84d] sm:text-sm">
          2026 GRAND FINALE · 圆满礼成
        </p>

        <h2 className="font-display text-balance text-3xl font-bold tracking-tight text-[#fff9ec] sm:text-5xl">
          {CEREMONY_TITLE}
        </h2>

        <p className="font-display mt-3 text-lg font-semibold text-[#f3cd72] sm:text-2xl">
          感谢每一位小糖人 · 江湖再会
        </p>

        <p className="mt-3 text-xs tracking-wider text-[#b7b0a3] sm:text-sm">
          北语主楼513 · 2026 病友赛荣耀封存
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={onReplay}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-6 py-2.5 text-xs font-semibold text-[#f5f2eb] transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e6b84d] whitespace-nowrap sm:text-sm"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>从封面重播全片</span>
          </button>

          <button
            type="button"
            onClick={onExportVideo}
            disabled={isExporting}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-gradient-to-r from-[#d49e32] via-[#e6b84d] to-[#f0cc73] px-6 py-2.5 text-xs font-bold text-[#14110a] shadow-lg shadow-[#e6b84d]/20 transition-transform duration-150 hover:scale-[1.02] disabled:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e6b84d] whitespace-nowrap sm:text-sm"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>{isExporting ? '正在合成MP4...' : '导出完整表彰视频 (.mp4)'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
