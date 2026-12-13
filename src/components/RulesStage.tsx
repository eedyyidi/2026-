import { ArrowRight, Scale } from 'lucide-react';
import { COMPETITION_RULES } from '../ceremony/data';

interface RulesStageProps {
  remainingSec: number;
  progressRatio: number;
  onProceed: () => void;
}

export function RulesStage({
  remainingSec,
  progressRatio,
  onProceed,
}: RulesStageProps) {
  return (
    <div
      data-testid="rules-stage"
      className="relative flex h-full w-full flex-col justify-between overflow-y-auto bg-[#0c0b10] px-6 py-5 sm:px-12 sm:py-8"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 75% 60% at 50% 14%, rgba(230, 184, 77, 0.2), rgba(200, 30, 43, 0.08) 50%, rgba(9, 9, 11, 0.98) 85%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 rounded-xl border border-[#e6b84d]/20"
      />

      {/* Header */}
      <div className="relative z-10 flex items-center justify-between gap-4 border-b border-white/10 pb-3 text-xs text-[#b7b0a3] sm:text-sm">
        <div className="flex items-center gap-2 text-[#e6b84d]">
          <Scale className="h-4 w-4" aria-hidden="true" />
          <span className="font-semibold tracking-wider">PROLOGUE · {COMPETITION_RULES.title}</span>
        </div>
        <span className="font-mono-tabular text-[#d9d2c5] whitespace-nowrap">小糖人评选机制</span>
      </div>

      {/* Rules Body */}
      <div className="relative z-10 mx-auto my-auto flex w-full max-w-4xl flex-col gap-3 py-2 sm:gap-4">
        <h2 className="font-display text-center text-lg font-bold leading-snug text-[#fff9ec] sm:text-[22px]">
          {COMPETITION_RULES.lead}
        </h2>

        <div className="rounded-xl border border-[#e6b84d]/25 bg-white/[0.03] px-5 py-4 sm:px-7 sm:py-5">
          <p className="mb-2.5 text-xs font-semibold tracking-wider text-[#e6b84d] sm:text-sm">
            重点规则：
          </p>
          <ol className="space-y-2 text-xs leading-relaxed text-[#ede7dc] sm:text-base">
            {COMPETITION_RULES.points.map((point) => (
              <li key={point} className="font-medium">
                {point}
              </li>
            ))}
          </ol>
        </div>
      </div>

      {/* Bottom progress & CTA */}
      <div className="relative z-10 flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex-1">
          <div className="mb-1.5 flex items-center justify-between text-xs text-[#bfb8ab]">
            <span>即将展示本届比赛板子</span>
            <span className="font-mono-tabular text-[#e6b84d]">
              {Math.max(1, Math.ceil(remainingSec))}s
            </span>
          </div>
          <div className="h-1 w-full overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full origin-left bg-[#e6b84d] transition-transform duration-150"
              style={{ transform: `scaleX(${Math.max(0.02, Math.min(1, progressRatio))})` }}
            />
          </div>
        </div>

        <button
          type="button"
          onClick={onProceed}
          className="inline-flex min-h-[40px] items-center justify-center gap-2 rounded-lg border border-[#e6b84d]/40 bg-[#e6b84d]/15 px-4 py-2 text-xs font-semibold text-[#ffe6a3] transition-colors hover:bg-[#e6b84d]/25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e6b84d] whitespace-nowrap shrink-0 sm:text-sm"
        >
          <span>查看比赛板子</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
