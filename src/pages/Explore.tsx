import { Link, useSearchParams } from 'react-router-dom'
import ScoreBadge from '../components/ScoreBadge'
import { ErrorBox, Loading } from '../components/Feedback'
import {
  fetchBusinesses,
  fetchIndustries,
  fetchLatestScores,
  hasPublicScore,
  useLoad,
} from '../lib/data'
import type { Business, Industry, Score } from '../lib/data'

type Data = {
  businesses: Business[]
  industries: Industry[]
  scores: Map<string, Score>
}

function Directory({ data }: { data: Data }) {
  const [params, setParams] = useSearchParams()
  const q = params.get('q') ?? ''
  const industry = params.get('industry') ?? ''
  const availability = params.get('score') ?? ''

  function update(key: string, value: string) {
    const next = new URLSearchParams(params)
    if (value) next.set(key, value)
    else next.delete(key)
    setParams(next, { replace: true })
  }

  const term = q.trim().toLowerCase()
  const results = data.businesses.filter((b) => {
    const scored = hasPublicScore(data.scores.get(b.id))
    if (industry && b.industries?.slug !== industry) return false
    if (availability === 'with' && !scored) return false
    if (availability === 'without' && scored) return false
    if (!term) return true
    return [b.name, b.trading_name, b.city, b.industries?.name].some((v) =>
      v?.toLowerCase().includes(term),
    )
  })

  const field =
    'rounded-full border border-line bg-white px-4 py-3 text-base outline-none focus:border-ink'

  return (
    <>
      <div className="mt-8 grid gap-3 md:grid-cols-[2fr_1fr_1fr]">
        <input
          type="search"
          value={q}
          onChange={(e) => update('q', e.target.value)}
          placeholder="Search by name, industry or town"
          aria-label="Search businesses"
          className={field}
        />
        <select
          value={industry}
          onChange={(e) => update('industry', e.target.value)}
          aria-label="Filter by industry"
          className={field}
        >
          <option value="">All industries</option>
          {data.industries.map((i) => (
            <option key={i.id} value={i.slug}>
              {i.name}
            </option>
          ))}
        </select>
        <select
          value={availability}
          onChange={(e) => update('score', e.target.value)}
          aria-label="Filter by score availability"
          className={field}
        >
          <option value="">Any score status</option>
          <option value="with">Has a published score</option>
          <option value="without">Not enough evidence yet</option>
        </select>
      </div>

      <p className="mt-6 text-sm text-muted">
        {results.length} {results.length === 1 ? 'business' : 'businesses'}
      </p>

      {data.businesses.length === 0 && (
        <p className="mt-6 text-muted">
          The directory is being built. Businesses will appear here once they
          have been added from official public sources.
        </p>
      )}

      {data.businesses.length > 0 && results.length === 0 && (
        <p className="mt-6 text-muted">
          No businesses match your search. Try a different name or clear the
          filters.
        </p>
      )}

      <div className="mt-4 grid gap-4 md:grid-cols-2">
        {results.map((b) => (
          <Link
            key={b.id}
            to={`/businesses/${b.slug}`}
            className="rounded-2xl border border-line p-6 hover:border-ink"
          >
            <p className="text-lg font-semibold">{b.name}</p>
            {b.trading_name && b.trading_name !== b.name && (
              <p className="text-sm text-muted">Trading as {b.trading_name}</p>
            )}
            <p className="mt-1 text-sm text-muted">
              {b.industries?.name ?? 'Industry not set'}
              {b.city ? ` · ${b.city}` : ''}
            </p>
            <div className="mt-4">
              <ScoreBadge score={data.scores.get(b.id)} />
            </div>
          </Link>
        ))}
      </div>
    </>
  )
}

export default function Explore() {
  const state = useLoad(async () => {
    const [businesses, industries, scores] = await Promise.all([
      fetchBusinesses(),
      fetchIndustries(),
      fetchLatestScores(),
    ])
    return { businesses, industries, scores }
  })

  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <h1 className="text-3xl font-semibold sm:text-5xl">Explore businesses</h1>
      <p className="mt-4 max-w-3xl text-lg text-muted">
        Search the BDI directory of established businesses in Botswana. A
        score appears only when enough real evidence supports it.
      </p>
      {state.status === 'loading' && <Loading />}
      {state.status === 'error' && <ErrorBox message={state.message} />}
      {state.status === 'ready' && <Directory data={state.data} />}
    </section>
  )
}