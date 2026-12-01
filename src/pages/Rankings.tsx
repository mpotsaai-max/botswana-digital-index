import { Link } from 'react-router-dom'
import { ErrorBox, Loading } from '../components/Feedback'
import ScoreBadge from '../components/ScoreBadge'
import {
  fetchBusinesses,
  fetchLatestScores,
  hasPublicScore,
  useLoad,
} from '../lib/data'

const thresholds = [
  ['Fewer than 20', 'No numerical score. The profile shows “Not enough evidence yet”.'],
  ['20 to 49', 'A provisional score, labelled low confidence. Not ranked.'],
  ['50 or more', 'May qualify for a full score and a ranking, subject to source diversity and quality.'],
]

export default function Rankings() {
  const state = useLoad(async () => {
    const [businesses, scores] = await Promise.all([
      fetchBusinesses(),
      fetchLatestScores(),
    ])
    const ranked = businesses
      .flatMap((b) => {
        const s = scores.get(b.id)
        return s && s.status === 'published' && s.score !== null
          ? [{ b, s, value: s.score }]
          : []
      })
      .sort((x, y) => y.value - x.value)
    const provisional = businesses.filter(
      (b) => scores.get(b.id)?.status === 'provisional',
    ).length
    const withScore = businesses.filter((b) => hasPublicScore(scores.get(b.id))).length
    return { ranked, provisional, withScore, total: businesses.length }
  })

  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <h1 className="text-3xl font-semibold sm:text-5xl">Rankings</h1>
      <p className="mt-4 max-w-3xl text-lg text-muted">
        Rankings include only businesses with enough real evidence. A business
        that does not meet the evidence thresholds is left out. Not enough data
        is never treated as a poor score.
      </p>

      {state.status === 'loading' && <Loading />}
      {state.status === 'error' && <ErrorBox message={state.message} />}

      {state.status === 'ready' && state.data.ranked.length === 0 && (
        <div className="mt-10 rounded-2xl border border-line p-6 sm:p-8">
          <h2 className="text-xl font-semibold">No rankings are published yet</h2>
          <p className="mt-2 max-w-3xl text-muted">
            BDI is collecting evidence from permitted sources. Rankings will
            appear once enough unique, eligible observations have been gathered
            and checked.
          </p>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            <div>
              <p className="text-3xl font-semibold">{state.data.total}</p>
              <p className="text-sm text-muted">businesses in the directory</p>
            </div>
            <div>
              <p className="text-3xl font-semibold">{state.data.provisional}</p>
              <p className="text-sm text-muted">with a provisional score</p>
            </div>
            <div>
              <p className="text-3xl font-semibold">{state.data.withScore}</p>
              <p className="text-sm text-muted">with any published score</p>
            </div>
          </div>
        </div>
      )}

      {state.status === 'ready' && state.data.ranked.length > 0 && (
        <div className="mt-10 overflow-x-auto rounded-2xl border border-line">
          <table className="w-full min-w-[32rem] text-left text-sm">
            <thead className="bg-surface text-muted">
              <tr>
                <th className="px-4 py-3 font-medium">Rank</th>
                <th className="px-4 py-3 font-medium">Business</th>
                <th className="px-4 py-3 font-medium">Industry</th>
                <th className="px-4 py-3 font-medium">BDRI</th>
                <th className="px-4 py-3 font-medium">Observations</th>
              </tr>
            </thead>
            <tbody>
              {state.data.ranked.map(({ b, s }, index) => (
                <tr key={b.id} className="border-t border-line">
                  <td className="px-4 py-3 font-medium">{index + 1}</td>
                  <td className="px-4 py-3">
                    <Link
                      to={`/businesses/${b.slug}`}
                      className="font-medium underline underline-offset-4"
                    >
                      {b.name}
                    </Link>
                  </td>
                  <td className="px-4 py-3 text-muted">
                    {b.industries?.name ?? '—'}
                  </td>
                  <td className="px-4 py-3">
                    <ScoreBadge score={s} />
                  </td>
                  <td className="px-4 py-3 text-muted">
                    {s.unique_observation_count}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <h2 className="mt-14 text-2xl font-semibold">When can a business be ranked?</h2>
      <p className="mt-2 max-w-3xl text-sm text-muted">
        Proposed thresholds, counted as unique eligible observations in the
        reporting period. They will be validated during the pilot.
      </p>
      <div className="mt-5 overflow-x-auto rounded-2xl border border-line">
        <table className="w-full min-w-[28rem] text-left text-sm">
          <tbody>
            {thresholds.map(([range, text]) => (
              <tr key={range} className="border-t border-line first:border-t-0">
                <td className="px-4 py-3 font-medium">{range}</td>
                <td className="px-4 py-3 text-muted">{text}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}