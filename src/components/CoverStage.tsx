import { Play } from 'lucide-react';
import { CEREMONY_SUBTITLE, CEREMONY_TITLE } from '../ceremony/data';

interface CoverStageProps {
  onStartCeremony: () => void;
  isPlaying: boolean;
  coverCountdownSec?: number;
}

export function CoverStage({
  onStartCeremony,
  isPlaying,
  coverCountdownSec,
}: CoverStageProps) {
  return (
    <div
      data-testid="cover-stage"
      className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-[#0b0a0e] px-6 py-8 text-center sm:px-12"
    >
      {/* Dramatic auditorium spotlight beams */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 68% 55% at 50% 18%, rgba(230, 184, 77, 0.22), rgba(200, 30, 43, 0.12) 45%, rgba(9, 9, 11, 0.96) 85%)',
        }}
      />
      <div
        aria-hidden="true"
        className="animate-stage-glow pointer-events-none absolute -top-24 left-1/2 h-96 w-[44rem] -translate-x-1/2 rounded-full bg-[#e6b84d]/12 blur-3xl"
      />

      {/* Double ceremonial frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 rounded-xl border border-[#e6b84d]/25 sm:inset-6"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-6 rounded-lg border border-white/8 sm:inset-8"
      />

      <div className="relative z-10 flex max-w-3xl flex-col items-center">
        {/* Custom SVG Ceremonial Trophy & Laurel Crest */}
        <div className="mb-4 flex items-center justify-center sm:mb-6">
          <svg
            width="92"
            height="72"
            viewBox="0 0 92 72"
            fill="none"
            aria-hidden="true"
            className="h-14 w-auto sm:h-16"
          >
            <path
              d="M20 52C12 44 10 31 15 19C17 24 20 28 24 30M72 52C80 44 82 31 77 19C75 24 72 28 68 30"
              stroke="#E6B84D"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
            <path
              d="M27 58C20 52 17 42 20 32C22 36 25 39 29 41M65 58C72 52 75 42 72 32C70 36 67 39 63 41"
              stroke="#E6B84D"
              strokeOpacity="0.6"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            <path
              d="M34 14H58V28C58 35.18 52.63 41 46 41C39.37 41 34 35.18 34 28V14Z"
              fill="url(#trophyGrad)"
              stroke="#FFE394"
              strokeWidth="1.5"
            />
            <path
              d="M34 18H27C27 25 29.5 30 34 31M58 18H65C65 25 62.5 30 58 31"
              stroke="#E6B84D"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
            <path d="M46 41V52M37 56H55M39 52H53" stroke="#E6B84D" strokeWidth="2.2" strokeLinecap="round" />
            <defs>
              <linearGradient id="trophyGrad" x1="34" y1="14" x2="58" y2="41" gradientUnits="userSpaceOnUse">
                <stop stopColor="#FFE08A" />
                <stop offset="0.55" stopColor="#D6A134" />
                <stop offset="1" stopColor="#9D6F18" />
              </linearGradient>
            </defs>
          </svg>
        </div>

        <p className="font-mono-tabular mb-2 text-xs tracking-[0.26em] text-[#e6b84d] sm:text-sm">
          2026 ANNUAL CEREMONY · {CEREMONY_SUBTITLE}
        </p>

        <h1 className="font-display text-balance text-3xl font-bold tracking-tight text-[#fff9ec] sm:text-5xl lg:text-6xl">
          {CEREMONY_TITLE}
        </h1>

        <div className="mt-8 flex flex-col items-center gap-3">
          <button
            type="button"
            onClick={onStartCeremony}
            className="inline-flex min-h-[48px] items-center gap-2.5 rounded-lg bg-gradient-to-r from-[#d49e32] via-[#e6b84d] to-[#f0cc73] px-7 py-3 text-sm font-bold text-[#14110a] shadow-lg shadow-[#e6b84d]/20 transition-transform duration-150 hover:scale-[1.02] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#e6b84d] whitespace-nowrap sm:text-base"
          >
            <Play className="h-4 w-4 fill-current" aria-hidden="true" />
            <span>{isPlaying ? '立即进入赛制介绍' : '开启颁奖盛典'}</span>
          </button>

          {isPlaying && typeof coverCountdownSec === 'number' && (
            <p className="font-mono-tabular text-xs text-[#d6b360]">
              盛典即将启幕 · {Math.max(1, Math.ceil(coverCountdownSec))}s
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
