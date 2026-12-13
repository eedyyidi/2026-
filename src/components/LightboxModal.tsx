import { useEffect } from 'react';
import { X } from 'lucide-react';
import { type GalleryImageItem } from '../ceremony/data';

interface LightboxModalProps {
  item: GalleryImageItem | null;
  onClose: () => void;
}

export function LightboxModal({ item, onClose }: LightboxModalProps) {
  useEffect(() => {
    if (!item) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${item.roundLabel} ${item.title} 大图预览`}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/88 p-4 backdrop-blur-sm sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#121217] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 border-b border-white/10 px-4 py-3 sm:px-5">
          <div className="min-w-0">
            <p className="font-mono-tabular text-xs text-[#e6b84d]">
              {item.roundLabel}
            </p>
            <h3 className="font-display truncate text-base font-bold text-[#fff9ec] sm:text-lg">
              {item.title} · {item.subtitle}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="关闭大图预览"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-[#f5f2eb] transition-colors hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e6b84d]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="flex flex-1 items-center justify-center overflow-auto bg-[#070709] p-3 sm:p-5">
          <img
            src={item.src}
            alt={item.alt}
            className="max-h-[78vh] w-auto rounded-lg object-contain"
          />
        </div>
      </div>
    </div>
  );
}
