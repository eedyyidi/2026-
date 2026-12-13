import { Download, RotateCcw } from 'lucide-react';
import { AWARDS, CEREMONY_TITLE, type AwardRankKey } from '../ceremony/data';

interface FinaleStageProps {
  onReplay: () => void;
  onSelectAward: (awardId: AwardRankKey) => void;
  onExportVideo: () => void;
  isExporting: boolean;
}

export function FinaleStage({
  onReplay,
  onSelectAward,
  onExportVideo,
  isExporting,
}: FinaleStageProps) {
  return (
    <div
      data-testid="finale-stage"
      className="relative flex h-full w-full flex-col justify-between overflow-y-auto bg-[#0b0a0e] px-6 py-6 sm:px-10 sm:py-8"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 75% 60% at 50% 10%, rgba(230, 184, 77, 0.18), rgba(9, 9, 11, 0.98) 80%)',
        }}
      />

      <div className="relative z-10 text-center">
        <p className="font-mono-tabular text-xs tracking-[0.22em] text-[#e6b84d]">
          2026 HONOR ROLL · 圆满落幕
        </p>
        <h2 className="font-display mt-1.5 text-2xl font-bold text-[#fff9ec] sm:text-4xl">
          {CEREMONY_TITLE} · 荣耀榜
        </h2>
        <p className="mt-1.5 text-xs text-[#bcb5a8] sm:text-sm">
          感谢每一位参赛选手、投票观众与说书人，明年赛场再聚！
        </p>
      </div>

      {/* Clean 4-item Honor Summary */}
      <div className="relative z-10 my-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {AWARDS.map((award) => (
          <button
            key={award.id}
            type="button"
            onClick={() => onSelectAward(award.id)}
            className={`group flex flex-col justify-between rounded-xl border p-4 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e6b84d] ${
              award.isGrandFinale
                ? 'border-[#e6b84d]/45 bg-[#e6b84d]/10 hover:bg-[#e6b84d]/15'
                : 'border-white/10 bg-white/[0.03] hover:border-[#e6b84d]/40 hover:bg-white/[0.06]'
            }`}
          >
            <div>
              <div className="flex items-center justify-between text-xs text-[#e6b84d]">
                <span className="font-semibold">{award.rankLabel}</span>
                <span className="font-mono-tabular text-[#9f988c]">
                  {award.chapterNumber}
                </span>
              </div>
              <div className="mt-2 space-y-1">
                {award.honorees.map((person) => (
                  <div key={person.name} className="flex items-baseline justify-between gap-2">
                    <span className="font-display text-base font-bold text-[#fff9ec] sm:text-lg">
                      {person.name}
                    </span>
                    {typeof person.votes === 'number' && (
                      <span className="font-mono-tabular text-xs font-semibold text-[#e6b84d]">
                        {person.votes}票
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>
            <span className="mt-3 text-xs text-[#b5aea2] group-hover:text-[#e6b84d]">
              重温介绍与感言 →
            </span>
          </button>
        ))}
      </div>

      <div className="relative z-10 flex flex-wrap items-center justify-center gap-3 pt-1">
        <button
          type="button"
          onClick={onReplay}
          className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-5 py-2 text-xs font-semibold text-[#f5f2eb] transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e6b84d] whitespace-nowrap sm:text-sm"
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          <span>从封面重播全片</span>
        </button>

        <button
          type="button"
          onClick={onExportVideo}
          disabled={isExporting}
          className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#e6b84d] px-5 py-2 text-xs font-semibold text-[#11100c] transition-colors hover:bg-[#f0c766] disabled:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e6b84d] whitespace-nowrap sm:text-sm"
        >
          <Download className="h-4 w-4" aria-hidden="true" />
          <span>{isExporting ? '正在合成MP4...' : '下载完整表彰视频 (.mp4)'}</span>
        </button>
      </div>
    </div>
  );
}
