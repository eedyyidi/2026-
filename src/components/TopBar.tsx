import { Download, Loader2 } from 'lucide-react';
import { AWARDS, CEREMONY_TITLE, type AwardRankKey } from '../ceremony/data';

interface TopBarProps {
  activeAwardId?: AwardRankKey;
  onSelectCover: () => void;
  onSelectAward: (awardId: AwardRankKey) => void;
  onExportVideo: () => void;
  isExporting: boolean;
}

export function TopBar({
  activeAwardId,
  onSelectCover,
  onSelectAward,
  onExportVideo,
  isExporting,
}: TopBarProps) {
  return (
    <header className="border-b border-white/10 bg-[#09090b]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-4 py-3.5 sm:px-6">
        <button
          type="button"
          onClick={onSelectCover}
          className="font-display text-left text-base font-bold tracking-tight text-[#f5f2eb] transition-colors hover:text-[#e6b84d] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#e6b84d] whitespace-nowrap shrink-0 sm:text-lg"
        >
          {CEREMONY_TITLE}
        </button>

        <nav
          aria-label="颁奖章节导航"
          className="hidden items-center gap-6 text-sm font-medium lg:flex"
        >
          {AWARDS.map((award) => {
            const isActive = activeAwardId === award.id;
            const navText =
              award.id === 'storyteller'
                ? '最佳说书人 · 漢lyhdsg'
                : `${award.rankLabel} · ${award.honorees.map((h) => h.name).join(' / ')}`;
            return (
              <button
                key={award.id}
                type="button"
                onClick={() => onSelectAward(award.id)}
                className={`relative py-1 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#e6b84d] ${
                  isActive
                    ? 'text-[#e6b84d]'
                    : 'text-[#b5b0a6] hover:text-[#f5f2eb]'
                }`}
              >
                {navText}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-[15px] h-0.5 bg-[#e6b84d]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onExportVideo}
            disabled={isExporting}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#e6b84d] px-4 py-2 text-xs font-semibold text-[#11100c] transition-colors hover:bg-[#f0c766] disabled:cursor-not-allowed disabled:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e6b84d] whitespace-nowrap shrink-0 sm:text-sm"
          >
            {isExporting ? (
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            ) : (
              <Download className="h-4 w-4" aria-hidden="true" />
            )}
            <span>{isExporting ? '正在合成MP4...' : '导出完整视频'}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
