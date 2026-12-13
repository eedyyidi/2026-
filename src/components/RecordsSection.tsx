import { Maximize2 } from 'lucide-react';
import { MATCH_RECORDS, type GalleryImageItem } from '../ceremony/data';

interface RecordsSectionProps {
  onOpenLightbox: (item: GalleryImageItem) => void;
}

export function RecordsSection({ onOpenLightbox }: RecordsSectionProps) {
  return (
    <section
      aria-labelledby="records-section-heading"
      className="rounded-xl border border-white/10 bg-[#121217] p-5 sm:p-6"
    >
      <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2 border-b border-white/10 pb-3">
        <h2
          id="records-section-heading"
          className="font-display text-lg font-bold text-[#f5f2eb] sm:text-xl"
        >
          比赛记录
        </h2>
        <span className="text-xs text-[#9c968b] sm:text-sm">
          四局魔典实况留档 · 点击任意截图放大查看
        </span>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
        {MATCH_RECORDS.map((record) => (
          <button
            key={record.id}
            type="button"
            onClick={() => onOpenLightbox(record)}
            aria-label={`查看 ${record.roundLabel} ${record.title} 比赛记录`}
            className="group flex flex-col overflow-hidden rounded-xl border border-white/10 bg-[#0b0b0f] p-2.5 text-left transition-colors hover:border-[#e6b84d]/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e6b84d]"
          >
            <div className="relative aspect-[9/16] w-full overflow-hidden rounded-lg bg-[#070709]">
              <img
                src={record.src}
                alt={record.alt}
                className="h-full w-full object-contain transition-transform duration-200 group-hover:scale-[1.02]"
              />
              <span className="absolute right-2 top-2 rounded bg-black/75 p-1.5 text-[#e6b84d] opacity-85 transition-opacity group-hover:opacity-100">
                <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </div>
            <div className="mt-2.5">
              <div className="flex items-baseline justify-between gap-2">
                <span className="font-display truncate text-sm font-bold text-[#fff9ec]">
                  {record.title}
                </span>
                <span className="font-mono-tabular shrink-0 text-[11px] text-[#e6b84d]">
                  {record.roundLabel}
                </span>
              </div>
              <p className="mt-0.5 truncate text-xs text-[#9e978b]">{record.subtitle}</p>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}
