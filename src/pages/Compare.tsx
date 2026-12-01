import { Link, useSearchParams } from 'react-router-dom'
import ScoreBadge from '../components/ScoreBadge'
import { ErrorBox, Loading } from '../components/Feedback'
import {
  fetchBusinesses,
  fetchLatestScores,
  formatDate,
  hasPublicScore,
  useLoad,
} from '../lib/data'
import type { Business, Score } from '../lib/data'

const slots = ['a', 'b', 'c'] as const

function Picker({
  businesses,
  scores,
}: {
  businesses: Business[]
  scores: Map<string, Score>
}) {
  const [params, setParams] = useSearchParams()

  function choose(key: string, value: string) {
    const next = new URLSearchParams(params)
    if (value) next.set(key, value)
    else next.delete(key)
    setParams(next, { replace: true })
  }

  const chosen = slots
    .map((k) => businesses.find((b) => b.slug === params.get(k)))
    .filter((b): b is Business => !!b)

  const rows: { label: string; render: (b: Business) => React.ReactNode }[] = [
    { label: 'Industry', render: (b) => b.industries?.name ?? 'Not yet set' },
    { label: 'Location', render: (b) => b.city ?? 'Not yet recorded' },
    {
      label: 'Official website',
      render: (b) =>
        b.website ? (
          <a
            href={b.website}
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-4"
          >
            {b.website.replace(/^https?:\/\/(www\.)?/, '')}
          </a>
        ) : (
          'Not yet verified'
        ),
    },
    { label: 'BDRI', render: (b) => <ScoreBadge score={scores.get(b.id)} /> },
    {
      label: 'Confidence',
      render: (b) => scores.get(b.id)?.confidence ?? 'Not available',
    },
    {
      label: 'Unique observations',
      render: (b) => scores.get(b.id)?.unique_observation_count ?? 0,
    },
    {
      label: 'Sources included',
      render: (b) => scores.get(b.id)?.source_count ?? 0,
    },
    {
      label: 'Score last calculated',
      render: (b) =>
        formatDate(scores.get(b.id)?.calculated_at) ?? 'Not yet calculated',
    },
  ]

  const field =
    'w-full rounded-full border border-line bg-white px-4 py-3 text-base outline-none focus:border-ink'
  const anyUnscored = chosen.some((b) => !hasPublicScore(scores.get(b.id)))

  return (
    <>
      <div className="mt-8 grid gap-3 md:grid-cols-3">
        {slots.map((k, index) => (
          <select
            key={k}
            value={params.get(k) ?? ''}
            onChange={(e) => choose(k, e.target.value)}
            aria-label={`Business ${index + 1}`}
            className={field}
          >
            <option value="">
              {index < 2 ? `Choose business ${index + 1}` : 'Add a third (optional)'}
            </option>
            {businesses.map((b) => (
              <option key={b.id} value={b.slug}>
                {b.name}
              </option>
            ))}
          </select>
        ))}
      </div>

      {chosen.length < 2 && (
        <p className="mt-8 text-muted">
          Choose at least two businesses to compare them side by side.
        </p>
      )}

      {chosen.length >= 2 && (
        <>
          <div className="mt-8 overflow-x-auto rounded-2xl border border-line">
            <table className="w-full min-w-[32rem] text-left text-sm">
              <thead className="bg-surface">
                <tr>
                  <th className="px-4 py-3 font-medium text-muted"> </th>
                  {chosen.map((b) => (
                    <th key={b.id} className="px-4 py-3 font-semibold">
                      <Link
                        to={`/businesses/${b.slug}`}
                        className="underline underline-offset-4"
                      >
                        {b.name}
                      </Link>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr key={row.label} className="border-t border-line">
                    <td className="px-4 py-3 font-medium text-muted">
                      {row.label}
                    </td>
                    {chosen.map((b) => (
                      <td key={b.id} className="px-4 py-3">
                        {row.render(b)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 max-w-3xl text-sm text-muted">
            {anyUnscored
              ? 'At least one of these businesses does not have enough evidence for a score yet, so their reputations cannot be compared fairly. '
              : ''}
            Comparisons are only meaningful where the evidence behind each
            business is comparable. Always check the amount of evidence and the
            sources included.
          </p>
        </>
      )}
    </>
  )
}

export default function Compare() {
  const state = useLoad(async () => {
    const [businesses, scores] = await Promise.all([
      fetchBusinesses(),
      fetchLatestScores(),
    ])
    return { businesses, scores }
  })

  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <h1 className="text-3xl font-semibold sm:text-5xl">Compare businesses</h1>
      <p className="mt-4 max-w-3xl text-lg text-muted">
        Put two or three businesses side by side. BDI shows how much evidence
        stands behind each one, so you can judge whether the comparison is
        fair.
      </p>
      {state.status === 'loading' && <Loading />}
      {state.status === 'error' && <ErrorBox message={state.message} />}
      {state.status === 'ready' && (
        <Picker
          businesses={state.data.businesses}
          scores={state.data.scores}
        />
      )}
    </section>
  )
}