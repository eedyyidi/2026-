import { PARTICIPANT_ROSTER } from '../ceremony/data';

export function RosterSection() {
  return (
    <section
      aria-labelledby="roster-section-heading"
      className="rounded-xl border border-white/10 bg-[#121217] p-5 sm:p-6"
    >
      <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2 border-b border-white/10 pb-3">
        <h2
          id="roster-section-heading"
          className="font-display text-lg font-bold text-[#f5f2eb] sm:text-xl"
        >
          参赛选手
        </h2>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#b7b0a3] sm:text-sm">
          <span>
            说书人：
            <strong className="font-semibold text-[#ff9d9d]">
              {PARTICIPANT_ROSTER.storyteller}
            </strong>
          </span>
          {PARTICIPANT_ROSTER.travelers.map((t) => (
            <span key={t.role}>
              {t.role}：
              <strong className="font-semibold text-[#e6b84d]">
                {t.name}
              </strong>
            </span>
          ))}
        </div>
      </div>

      <ol className="grid grid-cols-2 gap-x-6 gap-y-2 text-sm text-[#e6e0d4] sm:grid-cols-3 md:grid-cols-5">
        {PARTICIPANT_ROSTER.players.map((entry) => (
          <li key={entry} className="font-mono-tabular py-0.5">
            {entry}
          </li>
        ))}
      </ol>

      <div className="mt-5 border-t border-white/10 pt-4">
        <h3 className="mb-2.5 text-xs font-semibold tracking-wider text-[#e6b84d] sm:text-sm">
          特别致谢
        </h3>
        <div className="grid grid-cols-1 gap-2 text-sm sm:grid-cols-2 md:grid-cols-5">
          {PARTICIPANT_ROSTER.acknowledgements.map((ack) => (
            <div
              key={ack.label}
              className="rounded-lg border border-white/8 bg-[#0c0c10] px-3 py-2"
            >
              <span className="text-xs text-[#9c968b]">{ack.label}：</span>
              <span className="font-semibold text-[#fff6dc]">{ack.value}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
