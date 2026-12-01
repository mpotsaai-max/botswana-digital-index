import { Link } from 'react-router-dom'
import { BarList, Meter, SegmentBar } from './charts'
import { ErrorBox } from './Feedback'
import {
  fetchBusinesses,
  fetchIndustries,
  fetchLatestScores,
  useLoad,
} from '../lib/data'

export default function DirectoryInsights() {
  const state = useLoad(async () => {
    const [businesses, industries, scores] = await Promise.all([
      fetchBusinesses(),
      fetchIndustries(),
      fetchLatestScores(),
    ])
    return { businesses, industries, scores }
  })

  if (state.status === 'loading') {
    return <p className="py-6 text-muted">Loading directory insights…</p>
  }
  if (state.status === 'error') {
    return <ErrorBox message={state.message} />
  }

  const { businesses, industries, scores } = state.data
  const total = businesses.length

  const counts = industries.map((i) => ({
    label: i.name,
    value: businesses.filter((b) => b.industries?.slug === i.slug).length,
  }))
  const populated = counts.filter((c) => c.value > 0).sort((a, z) => z.value - a.value)
  const emptyIndustries = counts.length - populated.length

  const withWebsite = businesses.filter((b) => b.website).length
  const withCity = businesses.filter((b) => b.city).length
  const published = businesses.filter((b) => scores.get(b.id)?.status === 'published').length
  const provisional = businesses.filter((b) => scores.get(b.id)?.status === 'provisional').length
  const notEnough = total - published - provisional

  const insights: string[] = []
  if (total === 0) {
    insights.push(
      'The directory is empty. Businesses will appear once they are added from official public sources.',
    )
  } else {
    const top = populated[0]
    if (top) {
      insights.push(
        `${top.label} is the largest sector in the directory, with ${top.value} of ${total} businesses.`,
      )
    }
    if (withWebsite < total) {
      insights.push(
        `${withWebsite} of ${total} businesses have a verified official website. Verifying the rest is the next directory task.`,
      )
    }
    if (published + provisional === 0) {
      insights.push(
        `No business has enough evidence for a score yet. Each needs at least 20 unique, eligible observations, so all ${total} show “Not enough evidence yet”.`,
      )
    } else {
      insights.push(
        `${published} published and ${provisional} provisional scores are available. The rest do not yet have enough evidence.`,
      )
    }
    if (emptyIndustries > 0) {
      insights.push(
        `${emptyIndustries} of ${industries.length} industries have no businesses in the directory yet.`,
      )
    }
  }

  const card = 'rounded-2xl border border-line bg-white p-6'

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <div className={card}>
        <h3 className="text-lg font-semibold">Businesses by industry</h3>
        <p className="mt-1 text-sm text-muted">
          {total} {total === 1 ? 'business' : 'businesses'} in the directory
        </p>
        <div className="mt-5">
          {populated.length > 0 ? (
            <BarList items={populated} />
          ) : (
            <p className="text-sm text-muted">No businesses added yet.</p>
          )}
        </div>
        <Link
          to="/explore"
          className="mt-5 inline-block text-sm font-medium underline underline-offset-4"
        >
          Browse the directory
        </Link>
      </div>

      <div className={card}>
        <h3 className="text-lg font-semibold">Evidence readiness</h3>
        <p className="mt-1 text-sm text-muted">
          How many businesses have enough real evidence for a score
        </p>
        <div className="mt-5">
          <SegmentBar
            parts={[
              { label: 'Not enough evidence', value: notEnough, color: '#c4c8cc' },
              { label: 'Provisional', value: provisional, color: '#5cc8bc' },
              { label: 'Published', value: published, color: '#0f766e' },
            ]}
          />
        </div>
        <p className="mt-5 text-sm text-muted">
          A score needs at least 20 unique, eligible observations. Not enough
          evidence is never treated as a poor score.
        </p>
      </div>

      <div className={card}>
        <h3 className="text-lg font-semibold">Directory verification</h3>
        <p className="mt-1 text-sm text-muted">
          How complete and verified the directory records are
        </p>
        <div className="mt-5 space-y-5">
          <Meter label="Verified official website" value={withWebsite} total={total} />
          <Meter label="Location recorded" value={withCity} total={total} />
        </div>
      </div>

      <div className={card}>
        <h3 className="text-lg font-semibold">What the data says today</h3>
        <ul className="mt-4 space-y-3 text-sm leading-relaxed">
          {insights.map((text) => (
            <li key={text} className="flex gap-3">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
              <span>{text}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}