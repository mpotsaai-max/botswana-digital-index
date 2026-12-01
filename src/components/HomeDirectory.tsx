import { Link } from 'react-router-dom'
import {
  fetchBusinesses,
  fetchIndustries,
  fetchLatestScores,
  hasPublicScore,
  useLoad,
} from '../lib/data'

export default function HomeDirectory() {
  const state = useLoad(async () => {
    const [businesses, industries, scores] = await Promise.all([
      fetchBusinesses(),
      fetchIndustries(),
      fetchLatestScores(),
    ])
    return { businesses, industries, scores }
  })

  if (state.status !== 'ready') return null

  const { businesses, industries, scores } = state.data
  const scored = businesses.filter((b) => hasPublicScore(scores.get(b.id))).length

  const stats = [
    { value: businesses.length, label: 'businesses in the directory' },
    { value: industries.length, label: 'industries covered' },
    { value: scored, label: 'businesses with a published score' },
  ]

  return (
    <section className="mx-auto max-w-6xl px-4 pb-16">
      <div className="grid gap-4 sm:grid-cols-3">
        {stats.map((s) => (
          <div key={s.label} className="rounded-2xl border border-line p-6">
            <p className="text-4xl font-semibold">{s.value}</p>
            <p className="mt-1 text-sm text-muted">{s.label}</p>
          </div>
        ))}
      </div>

      <h2 className="mt-14 text-2xl font-semibold">Browse by industry</h2>
      <div className="mt-5 flex flex-wrap gap-2">
        {industries.map((i) => (
          <Link
            key={i.id}
            to={`/industries/${i.slug}`}
            className="rounded-full border border-line px-4 py-2 text-sm hover:border-ink"
          >
            {i.name}
          </Link>
        ))}
      </div>

      {businesses.length > 0 && (
        <>
          <div className="mt-14 flex items-end justify-between gap-4">
            <h2 className="text-2xl font-semibold">In the directory</h2>
            <Link
              to="/explore"
              className="text-sm font-medium underline underline-offset-4"
            >
              See all businesses
            </Link>
          </div>
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {businesses.slice(0, 6).map((b) => (
              <Link
                key={b.id}
                to={`/businesses/${b.slug}`}
                className="rounded-2xl border border-line p-6 hover:border-ink"
              >
                <p className="text-lg font-semibold">{b.name}</p>
                <p className="mt-1 text-sm text-muted">
                  {b.industries?.name ?? 'Industry not set'}
                  {b.city ? ` · ${b.city}` : ''}
                </p>
              </Link>
            ))}
          </div>
        </>
      )}
    </section>
  )
}