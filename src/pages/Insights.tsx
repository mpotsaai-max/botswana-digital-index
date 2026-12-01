import DirectoryInsights from '../components/DirectoryInsights'

const coming = [
  'Recurring complaint themes within an industry, such as waiting time, billing or refunds',
  'How public response performance differs across a sector',
  'Reputation movements, only where there is enough trend evidence',
  'Decision guides that help consumers compare options',
]

const protections = [
  'Insights are aggregated at business and industry level.',
  'Private consumer information is never shown.',
  'Allegations are never presented as proven facts.',
  'Every insight shows its sources, period, evidence volume and limits.',
]

export default function Insights() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <p className="text-sm font-medium text-muted">Consumer insights</p>
      <h1 className="mt-2 text-3xl font-semibold sm:text-5xl">
        Insights from the BDI directory
      </h1>
      <p className="mt-5 max-w-3xl text-lg text-muted">
        Aggregated findings, published only when real evidence supports them.
        The figures below describe the directory itself. Consumer sentiment and
        complaint insights will appear as evidence is collected during the
        pilot.
      </p>

      <div className="mt-10">
        <DirectoryInsights />
      </div>

      <div className="mt-16 grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl border border-line p-6">
          <h2 className="text-xl font-semibold">What Consumer Insights will show</h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed">
            {coming.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </div>
        <div className="rounded-2xl border border-line p-6">
          <h2 className="text-xl font-semibold">How consumers are protected</h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed">
            {protections.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </div>
      </div>

      <p className="mt-10 max-w-3xl text-sm text-muted">
        BDI does not publish placeholder statistics. When there is not enough
        evidence for an insight, we say so.
      </p>
    </section>
  )
}