import { Maximize2 } from 'lucide-react';
import {
  COMPETITION_RULES,
  SCRIPT_BOARDS,
  type GalleryImageItem,
} from '../ceremony/data';

interface PreCeremonySectionProps {
  onOpenLightbox: (item: GalleryImageItem) => void;
}

export function PreCeremonySection({ onOpenLightbox }: PreCeremonySectionProps) {
  return (
    <section
      aria-labelledby="rules-boards-heading"
      className="flex flex-col gap-5 rounded-xl border border-white/10 bg-[#121217] p-5 sm:p-6"
    >
      {/* Rules Header + Points */}
      <div className="border-b border-white/10 pb-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2
            id="rules-boards-heading"
            className="font-display text-lg font-bold text-[#f5f2eb] sm:text-xl"
          >
            赛制升级与比赛板子
          </h2>
          <span className="text-xs text-[#e6b84d]">赛前规则与四局剧本总览</span>
        </div>

        <p className="mt-3 text-sm font-semibold leading-relaxed text-[#fff5db] sm:text-base">
          {COMPETITION_RULES.lead}
        </p>

        <div className="mt-3 rounded-lg border border-white/8 bg-[#0c0c10] p-4">
          <p className="mb-2 text-xs font-semibold text-[#e6b84d]">重点：</p>
          <ol className="space-y-1.5 text-xs leading-relaxed text-[#dbd5ca] sm:text-sm">
            {COMPETITION_RULES.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ol>
        </div>
      </div>

      {/* 4 Script Boards */}
      <div>
        <div className="mb-3 flex items-baseline justify-between gap-2">
          <h3 className="font-display text-base font-bold text-[#f5f2eb] sm:text-lg">
            比赛板子
          </h3>
          <span className="text-xs text-[#9c968b]">点击板子可放大阅读全部角色</span>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
          {SCRIPT_BOARDS.map((board) => (
            <button
              key={board.id}
              type="button"
              onClick={() => onOpenLightbox(board)}
              aria-label={`查看比赛板子 ${board.title}`}
              className="group flex flex-col overflow-hidden rounded-xl border border-white/10 bg-[#0b0b0f] p-2.5 text-left transition-colors hover:border-[#e6b84d]/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e6b84d]"
            >
              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-lg bg-[#070709]">
                <img
                  src={board.src}
                  alt={board.alt}
                  className="h-full w-full object-contain transition-transform duration-200 group-hover:scale-[1.02]"
                />
                <span className="absolute right-2 top-2 rounded bg-black/75 p-1.5 text-[#e6b84d] opacity-85 transition-opacity group-hover:opacity-100">
                  <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </div>
              <div className="mt-2.5">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-display truncate text-sm font-bold text-[#fff9ec]">
                    {board.title}
                  </span>
                  <span className="font-mono-tabular shrink-0 text-[11px] text-[#e6b84d]">
                    {board.roundLabel}
                  </span>
                </div>
                <p className="mt-0.5 truncate text-xs text-[#9e978b]">{board.subtitle}</p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
