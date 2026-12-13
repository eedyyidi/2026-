import { Download, RotateCcw } from 'lucide-react';
import { CEREMONY_TITLE, PARTICIPANT_ROSTER } from '../ceremony/data';

interface RosterStageProps {
  onReplay: () => void;
  onExportVideo: () => void;
  isExporting: boolean;
}

export function RosterStage({
  onReplay,
  onExportVideo,
  isExporting,
}: RosterStageProps) {
  return (
    <div
      data-testid="roster-stage"
      className="relative flex h-full w-full flex-col justify-between overflow-y-auto bg-[#0b0a0e] px-6 py-5 sm:px-10 sm:py-7"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 75% 60% at 50% 10%, rgba(230, 184, 77, 0.16), rgba(9, 9, 11, 0.98) 82%)',
        }}
      />

      <div className="relative z-10 text-center">
        <p className="font-mono-tabular text-xs tracking-[0.22em] text-[#e6b84d]">
          2026 PARTICIPANT ROSTER · 感谢全体参与者
        </p>
        <h2 className="font-display mt-1 text-2xl font-bold text-[#fff9ec] sm:text-3xl">
          {CEREMONY_TITLE} · 全部参赛选手名单
        </h2>
      </div>

      <div className="relative z-10 my-3 flex flex-col gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-5 py-4">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-2.5 text-xs sm:text-sm">
          <div>
            <span className="text-[#a8a196]">说书人：</span>
            <span className="font-display font-bold text-[#ff9d9d]">
              {PARTICIPANT_ROSTER.storyteller}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            {PARTICIPANT_ROSTER.travelers.map((t) => (
              <span key={t.role}>
                <span className="text-[#a8a196]">{t.role}：</span>
                <span className="font-semibold text-[#e6b84d]">{t.name}</span>
              </span>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-x-4 gap-y-1.5 text-xs text-[#ece6da] sm:grid-cols-3 md:grid-cols-5 sm:text-sm">
          {PARTICIPANT_ROSTER.players.map((entry) => (
            <div key={entry} className="font-mono-tabular truncate py-0.5">
              {entry}
            </div>
          ))}
        </div>

        <div className="border-t border-white/10 pt-2.5">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-xs sm:text-sm">
            <span className="font-semibold text-[#e6b84d]">特别致谢：</span>
            {PARTICIPANT_ROSTER.acknowledgements.map((ack) => (
              <span key={ack.label} className="whitespace-nowrap">
                <span className="text-[#a8a196]">{ack.label}：</span>
                <span className="font-medium text-[#fff4d4]">{ack.value}</span>
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="relative z-10 flex flex-wrap items-center justify-center gap-3 pt-1">
        <button
          type="button"
          onClick={onReplay}
          className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-5 py-2 text-xs font-semibold text-[#f5f2eb] transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e6b84d] whitespace-nowrap sm:text-sm"
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          <span>从封面重播全片</span>
        </button>

        <button
          type="button"
          onClick={onExportVideo}
          disabled={isExporting}
          className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#e6b84d] px-5 py-2 text-xs font-semibold text-[#11100c] transition-colors hover:bg-[#f0c766] disabled:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e6b84d] whitespace-nowrap sm:text-sm"
        >
          <Download className="h-4 w-4" aria-hidden="true" />
          <span>{isExporting ? '正在合成MP4...' : '下载完整表彰视频 (.mp4)'}</span>
        </button>
      </div>
    </div>
  );
}
