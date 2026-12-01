const themes = ['Waiting time', 'Billing', 'Refunds', 'Staff behaviour']
const sentiments = ['Positive', 'Neutral', 'Negative']
const evidence = ['Sources', 'Period', 'Last update', 'Confidence']

export default function HeroVisual() {
  return (
    <figure>
      <div className="rounded-3xl border border-line bg-white p-5 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.18)] sm:p-6">
        <div className="flex items-center gap-3">
          <div className="h-11 w-11 rounded-xl border border-line bg-surface" />
          <div className="flex-1">
            <div className="h-3 w-40 max-w-full rounded bg-line" />
            <div className="mt-2 h-2.5 w-24 rounded bg-surface" />
          </div>
          <span className="rounded-full border border-line px-3 py-1 text-xs text-muted">
            Business profile
          </span>
        </div>

        <div className="mt-5 grid gap-3 sm:grid-cols-[1fr_1.4fr]">
          <div className="flex flex-col items-center justify-center rounded-2xl border border-line p-4 text-center">
            <svg viewBox="0 0 100 100" className="h-24 w-24" aria-hidden="true">
              <circle
                cx="50"
                cy="50"
                r="40"
                fill="none"
                stroke="#d4d4d4"
                strokeWidth="6"
                strokeDasharray="3 7"
                strokeLinecap="round"
              />
              <text x="50" y="56" textAnchor="middle" fontSize="16" fill="#5f6368">
                BDRI
              </text>
            </svg>
            <p className="mt-2 text-xs text-muted">
              Score appears when the evidence is sufficient
            </p>
          </div>

          <div className="rounded-2xl border border-line p-4">
            <p className="text-xs font-medium text-muted">Sentiment</p>
            <div className="mt-3 space-y-3">
              {sentiments.map((s) => (
                <div key={s}>
                  <p className="text-xs text-muted">{s}</p>
                  <div className="mt-1 h-2.5 rounded-full border border-dashed border-line" />
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-3 rounded-2xl border border-line p-4">
          <p className="text-xs font-medium text-muted">Complaint themes</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {themes.map((t) => (
              <span
                key={t}
                className="rounded-full border border-dashed border-line px-3 py-1 text-xs text-muted"
              >
                {t}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {evidence.map((e) => (
            <div key={e} className="rounded-xl border border-line p-3">
              <p className="text-[11px] text-muted">{e}</p>
              <p className="mt-1 text-sm font-medium">—</p>
            </div>
          ))}
        </div>
      </div>
      <figcaption className="mt-3 text-center text-xs text-muted">
        Illustration of how a BDI profile is organised. It shows no data.
      </figcaption>
    </figure>
  )
}