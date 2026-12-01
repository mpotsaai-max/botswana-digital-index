type Item = { label: string; value: number }
type Part = { label: string; value: number; color: string }

export function BarList({ items }: { items: Item[] }) {
  const max = Math.max(1, ...items.map((i) => i.value))
  return (
    <ul className="space-y-3">
      {items.map((i) => (
        <li key={i.label}>
          <div className="flex items-baseline justify-between gap-4 text-sm">
            <span>{i.label}</span>
            <span className="font-medium">{i.value}</span>
          </div>
          <div className="mt-1.5 h-2.5 rounded-full bg-surface">
            <div
              className="h-2.5 rounded-full bg-accent transition-all"
              style={{ width: `${(i.value / max) * 100}%` }}
            />
          </div>
        </li>
      ))}
    </ul>
  )
}

export function Meter({
  label,
  value,
  total,
}: {
  label: string
  value: number
  total: number
}) {
  const pct = total === 0 ? 0 : Math.round((value / total) * 100)
  return (
    <div>
      <div className="flex items-baseline justify-between gap-4 text-sm">
        <span>{label}</span>
        <span className="font-medium">
          {value} of {total} · {pct}%
        </span>
      </div>
      <div className="mt-2 h-2.5 rounded-full bg-surface">
        <div
          className="h-2.5 rounded-full bg-accent transition-all"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  )
}

export function SegmentBar({ parts }: { parts: Part[] }) {
  const total = parts.reduce((sum, p) => sum + p.value, 0) || 1
  return (
    <div>
      <div className="flex h-4 overflow-hidden rounded-full bg-surface">
        {parts.map(
          (p) =>
            p.value > 0 && (
              <div
                key={p.label}
                style={{ width: `${(p.value / total) * 100}%`, background: p.color }}
              />
            ),
        )}
      </div>
      <ul className="mt-4 grid gap-2 text-sm sm:grid-cols-3">
        {parts.map((p) => (
          <li key={p.label} className="flex items-center gap-2">
            <span
              className="h-3 w-3 shrink-0 rounded-full"
              style={{ background: p.color }}
            />
            <span className="text-muted">{p.label}</span>
            <span className="ml-auto font-medium">{p.value}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export function Donut({ parts, centerLabel }: { parts: Part[]; centerLabel: string }) {
  const total = parts.reduce((sum, p) => sum + p.value, 0) || 1
  const segments = parts.reduce<(Part & { start: number; pct: number })[]>(
    (list, p) => {
      const start = list.length ? list[list.length - 1].start + list[list.length - 1].pct : 0
      list.push({ ...p, start, pct: (p.value / total) * 100 })
      return list
    },
    [],
  )

  return (
    <div className="flex flex-col items-center gap-8 sm:flex-row">
      <div className="relative h-48 w-48 shrink-0">
        <svg
          viewBox="0 0 42 42"
          className="h-48 w-48 -rotate-90"
          role="img"
          aria-label={centerLabel}
        >
          <circle cx="21" cy="21" r="15.915" fill="none" stroke="#f1f1f1" strokeWidth="6" />
          {segments.map((s) => (
            <circle
              key={s.label}
              cx="21"
              cy="21"
              r="15.915"
              fill="none"
              stroke={s.color}
              strokeWidth="6"
              strokeDasharray={`${s.pct} ${100 - s.pct}`}
              strokeDashoffset={-s.start}
            />
          ))}
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
          <span className="text-3xl font-semibold">{total}%</span>
          <span className="text-xs text-muted">{centerLabel}</span>
        </div>
      </div>
      <ul className="w-full space-y-3 text-sm">
        {segments.map((s) => (
          <li key={s.label} className="flex items-center gap-3">
            <span
              className="h-3 w-3 shrink-0 rounded-full"
              style={{ background: s.color }}
            />
            <span>{s.label}</span>
            <span className="ml-auto font-medium">{Math.round(s.pct)}%</span>
          </li>
        ))}
      </ul>
    </div>
  )
}