import { ArrowUpRight } from 'lucide-react';
import { AWARDS, type AwardRankKey } from '../ceremony/data';

interface HonorDirectoryProps {
  activeAwardId?: AwardRankKey;
  onSelectAward: (awardId: AwardRankKey) => void;
}

export function HonorDirectory({
  activeAwardId,
  onSelectAward,
}: HonorDirectoryProps) {
  return (
    <section aria-labelledby="honor-directory-heading" className="pt-2">
      <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2 border-b border-white/10 pb-3">
        <h2
          id="honor-directory-heading"
          className="font-display text-lg font-bold text-[#f5f2eb] sm:text-xl"
        >
          本届表彰名单与章节目录
        </h2>
        <p className="text-xs text-[#9c968b] sm:text-sm">
          点击任意奖项可直达「人物介绍 → 获奖感言」完整流程
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {AWARDS.map((award) => {
          const isActive = activeAwardId === award.id;
          const isStoryteller = Boolean(award.isGrandFinale);
          return (
            <button
              key={award.id}
              type="button"
              onClick={() => onSelectAward(award.id)}
              className={`group flex flex-col justify-between rounded-xl border p-4 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e6b84d] ${
                isActive
                  ? 'border-[#e6b84d] bg-[#e6b84d]/10'
                  : isStoryteller
                    ? 'border-[#c81e2b]/45 bg-[#1a1114] hover:border-[#e6b84d]/60'
                    : 'border-white/10 bg-[#121217] hover:border-white/25'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`text-xs font-semibold ${
                      isStoryteller ? 'text-[#ff9494]' : 'text-[#e6b84d]'
                    }`}
                  >
                    {award.chapterNumber} · {award.rankLabel}
                  </span>
                  <ArrowUpRight
                    className="h-4 w-4 text-[#8c867c] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#e6b84d]"
                    aria-hidden="true"
                  />
                </div>

                <div className="mt-2.5 space-y-1">
                  {award.honorees.map((person) => (
                    <div
                      key={person.name}
                      className="flex items-baseline justify-between gap-2"
                    >
                      <span className="font-display text-lg font-bold text-[#fff9ec]">
                        {person.name}
                      </span>
                      {typeof person.votes === 'number' && (
                        <span className="font-mono-tabular text-xs font-semibold text-[#e6b84d]">
                          {person.votes} 票
                        </span>
                      )}
                    </div>
                  ))}
                </div>

                <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#a8a196]">
                  {award.citation}
                </p>
              </div>

              <div className="mt-3 flex items-center gap-2 border-t border-white/8 pt-2.5 text-xs text-[#9e978b]">
                <span>先介绍后感言</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono-tabular">
                  {Math.round(award.videoDurationSec)}s 视频
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
