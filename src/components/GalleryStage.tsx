import { ArrowRight, Maximize2 } from 'lucide-react';
import { type GalleryImageItem } from '../ceremony/data';

interface GalleryStageProps {
  testId: string;
  eyebrow: string;
  title: string;
  nextLabel: string;
  nextButtonText: string;
  items: GalleryImageItem[];
  remainingSec: number;
  progressRatio: number;
  onProceed: () => void;
  onOpenLightbox: (item: GalleryImageItem) => void;
}

export function GalleryStage({
  testId,
  eyebrow,
  title,
  nextLabel,
  nextButtonText,
  items,
  remainingSec,
  progressRatio,
  onProceed,
  onOpenLightbox,
}: GalleryStageProps) {
  return (
    <div
      data-testid={testId}
      className="relative flex h-full w-full flex-col justify-between overflow-y-auto bg-[#0b0a0f] px-5 py-4 sm:px-9 sm:py-6"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 75% 55% at 50% 10%, rgba(230, 184, 77, 0.16), rgba(9, 9, 11, 0.98) 85%)',
        }}
      />

      {/* Header */}
      <div className="relative z-10 flex flex-wrap items-baseline justify-between gap-2 border-b border-white/10 pb-2.5">
        <div>
          <p className="font-mono-tabular text-[11px] tracking-[0.2em] text-[#e6b84d] sm:text-xs">
            {eyebrow}
          </p>
          <h2 className="font-display text-lg font-bold text-[#fff9ec] sm:text-2xl">
            {title}
          </h2>
        </div>
        <span className="text-xs text-[#a8a196]">点击任意图片可放大查看细节</span>
      </div>

      {/* 4-column showcase preserving full portrait aspect without cropping */}
      <div className="relative z-10 my-3 grid flex-1 grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
        {items.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => onOpenLightbox(item)}
            aria-label={`放大查看 ${item.roundLabel} ${item.title}`}
            className="group flex flex-col overflow-hidden rounded-xl border border-white/12 bg-black/50 p-2 text-left transition-colors hover:border-[#e6b84d]/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e6b84d]"
          >
            <div className="relative flex min-h-0 flex-1 items-center justify-center overflow-hidden rounded-lg bg-[#070709]">
              <img
                src={item.src}
                alt={item.alt}
                className="max-h-[190px] w-full object-contain transition-transform duration-200 group-hover:scale-[1.02] sm:max-h-[300px] lg:max-h-[360px]"
              />
              <span className="absolute right-2 top-2 rounded bg-black/70 p-1 text-[#e6b84d] opacity-80 transition-opacity group-hover:opacity-100">
                <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </div>
            <div className="mt-2 px-1">
              <div className="flex items-baseline justify-between gap-2">
                <span className="font-display truncate text-xs font-bold text-[#fff9ec] sm:text-sm">
                  {item.title}
                </span>
                <span className="font-mono-tabular shrink-0 text-[11px] text-[#e6b84d]">
                  {item.roundLabel}
                </span>
              </div>
              <p className="truncate text-[11px] text-[#9f988c]">{item.subtitle}</p>
            </div>
          </button>
        ))}
      </div>

      {/* Bottom progress & CTA */}
      <div className="relative z-10 flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex-1">
          <div className="mb-1 flex items-center justify-between text-xs text-[#bfb8ab]">
            <span>{nextLabel}</span>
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
          <span>{nextButtonText}</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
