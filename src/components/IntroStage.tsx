import { ArrowRight, Crown, Medal, Mic2, Trophy } from 'lucide-react';
import { type AwardItem } from '../ceremony/data';

interface IntroStageProps {
  award: AwardItem;
  remainingSec: number;
  progressRatio: number;
  onProceedToSpeech: () => void;
}

export function IntroStage({
  award,
  remainingSec,
  progressRatio,
  onProceedToSpeech,
}: IntroStageProps) {
  const isStoryteller = Boolean(award.isGrandFinale);
  const isChampion = award.id === 'champion';
  const isRunnerUp = award.id === 'runner-up';

  const RankIcon = isStoryteller
    ? Mic2
    : isChampion
      ? Crown
      : isRunnerUp
        ? Trophy
        : Medal;

  return (
    <div
      data-testid={`intro-stage-${award.id}`}
      className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#0c0b10] px-6 py-6 sm:px-12 sm:py-9"
    >
      {/* Spotlight radial wash tuned by award tier */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background: isStoryteller
            ? 'radial-gradient(ellipse 75% 65% at 50% 20%, rgba(200, 30, 43, 0.28), rgba(230, 184, 77, 0.16) 45%, rgba(9, 9, 11, 0.97) 85%)'
            : isChampion
              ? 'radial-gradient(ellipse 70% 60% at 50% 15%, rgba(230, 184, 77, 0.24), rgba(9, 9, 11, 0.96) 80%)'
              : 'radial-gradient(ellipse 65% 55% at 50% 20%, rgba(180, 165, 140, 0.18), rgba(9, 9, 11, 0.97) 82%)',
        }}
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 rounded-xl border border-[#e6b84d]/20"
      />

      {/* Top metadata line */}
      <div className="relative z-10 flex items-center justify-between gap-4 border-b border-white/10 pb-3 text-xs text-[#b7b0a3] sm:text-sm">
        <div className="flex items-center gap-2.5">
          <span className="font-mono-tabular font-semibold text-[#e6b84d]">
            CHAPTER {award.chapterNumber}
          </span>
          <span aria-hidden="true">/</span>
          <span>{award.rankSubtitle}</span>
        </div>
        <span className="font-mono-tabular text-[#d9d2c5] whitespace-nowrap shrink-0">
          {isStoryteller ? '压轴特别表彰' : '人物荣耀介绍'}
        </span>
      </div>

      {/* Main honoree spotlight */}
      <div className="relative z-10 my-auto flex flex-col items-center text-center">
        <div
          className={`mb-3 inline-flex items-center gap-2 text-sm font-semibold tracking-widest sm:text-base ${
            isStoryteller ? 'text-[#ff8f8f]' : 'text-[#e6b84d]'
          }`}
        >
          <RankIcon className="h-5 w-5" aria-hidden="true" />
          <span>
            {isStoryteller ? '最最最重要的压轴大奖 · 最佳说书人' : `2026年病友赛 · ${award.rankLabel}`}
          </span>
        </div>

        {/* Honoree Names */}
        {award.honorees.length === 1 ? (
          <div className="flex flex-col items-center">
            <h2 className="font-display text-balance text-4xl font-bold tracking-tight text-[#fff9ec] sm:text-6xl">
              {award.honorees[0].name}
            </h2>
            {typeof award.honorees[0].votes === 'number' && (
              <p className="font-mono-tabular mt-2 text-lg font-semibold text-[#e6b84d] sm:text-2xl">
                {award.honorees[0].votes} 票
              </p>
            )}
            {award.honorees[0].note && !award.honorees[0].votes && (
              <p className="mt-2 text-sm font-medium text-[#f2c86b] sm:text-base">
                {award.honorees[0].note}
              </p>
            )}
          </div>
        ) : (
          <div className="grid w-full max-w-2xl grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-8">
            {award.honorees.map((person) => (
              <div
                key={person.name}
                className="flex flex-col items-center rounded-xl border border-white/12 bg-white/[0.03] px-5 py-4"
              >
                <h2 className="font-display text-2xl font-bold text-[#fff9ec] sm:text-4xl">
                  {person.name}
                </h2>
                {typeof person.votes === 'number' && (
                  <p className="font-mono-tabular mt-1.5 text-lg font-semibold text-[#e6b84d] sm:text-xl">
                    {person.votes} 票
                  </p>
                )}
              </div>
            ))}
          </div>
        )}

        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#dbd5ca] sm:mt-5 sm:text-base">
          {award.citation}
        </p>

        <div className="mt-4 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs text-[#a8a196] sm:text-sm">
          {award.highlights.map((item, idx) => (
            <span key={item} className="inline-flex items-center gap-3">
              {idx > 0 && <span aria-hidden="true">·</span>}
              <span>{item}</span>
            </span>
          ))}
        </div>
      </div>

      {/* Bottom auto-advance progress & immediate speech CTA */}
      <div className="relative z-10 flex flex-col gap-3 pt-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex-1">
          <div className="mb-1.5 flex items-center justify-between text-xs text-[#bfb8ab]">
            <span>即将播放获奖感言视频</span>
            <span className="font-mono-tabular text-[#e6b84d]">
              {Math.max(1, Math.ceil(remainingSec))}s
            </span>
          </div>
          <div className="h-1 w-full overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full bg-[#e6b84d] transition-transform duration-150 origin-left"
              style={{ transform: `scaleX(${Math.max(0.02, Math.min(1, progressRatio))})` }}
            />
          </div>
        </div>

        <button
          type="button"
          onClick={onProceedToSpeech}
          className="inline-flex min-h-[40px] items-center justify-center gap-2 rounded-lg border border-[#e6b84d]/40 bg-[#e6b84d]/15 px-4 py-2 text-xs font-semibold text-[#ffe6a3] transition-colors hover:bg-[#e6b84d]/25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e6b84d] whitespace-nowrap shrink-0 sm:text-sm"
        >
          <span>播放获奖感言</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
