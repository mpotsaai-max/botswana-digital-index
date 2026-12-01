import { Link, useParams } from 'react-router-dom'
import ScoreBadge from '../components/ScoreBadge'
import { ErrorBox, Loading } from '../components/Feedback'
import {
  fetchBusinesses,
  fetchIndustries,
  fetchLatestScores,
  useLoad,
} from '../lib/data'

function Industry({ slug }: { slug: string }) {
  const state = useLoad(async () => {
    const [industries, businesses, scores] = await Promise.all([
      fetchIndustries(),
      fetchBusinesses(),
      fetchLatestScores(),
    ])
    const industry = industries.find((i) => i.slug === slug) ?? null
    const inIndustry = businesses.filter((b) => b.industries?.slug === slug)
    return { industry, inIndustry, scores }
  })

  if (state.status === 'loading') {
    return (
      <section className="mx-auto max-w-6xl px-4 py-16">
        <Loading />
      </section>
    )
  }
  if (state.status === 'error') {
    return (
      <section className="mx-auto max-w-6xl px-4 py-16">
        <ErrorBox message={state.message} />
      </section>
    )
  }

  const { industry, inIndustry, scores } = state.data

  if (!industry) {
    return (
      <section className="mx-auto max-w-6xl px-4 py-16">
        <h1 className="text-3xl font-semibold">Industry not found</h1>
        <Link
          to="/industries"
          className="mt-6 inline-block text-sm font-medium underline underline-offset-4"
        >
          Back to all industries
        </Link>
      </section>
    )
  }

  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <nav className="text-sm text-muted">
        <Link to="/industries" className="hover:text-ink">
          Industries
        </Link>
      </nav>
      <h1 className="mt-4 text-3xl font-semibold sm:text-5xl">
        {industry.name}
      </h1>
      <p className="mt-4 max-w-3xl text-lg text-muted">
        {inIndustry.length === 0
          ? 'No businesses have been added to this industry yet.'
          : `${inIndustry.length} ${inIndustry.length === 1 ? 'business' : 'businesses'} in the directory. Scores appear only where enough real evidence exists.`}
      </p>

      <div className="mt-10 grid gap-4 md:grid-cols-2">
        {inIndustry.map((b) => (
          <Link
            key={b.id}
            to={`/businesses/${b.slug}`}
            className="rounded-2xl border border-line p-6 hover:border-ink"
          >
            <p className="text-lg font-semibold">{b.name}</p>
            <p className="mt-1 text-sm text-muted">
              {b.city ?? 'Location not yet recorded'}
            </p>
            <div className="mt-4">
              <ScoreBadge score={scores.get(b.id)} />
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}

export default function IndustryDetail() {
  const { slug } = useParams()
  return <Industry key={slug} slug={slug ?? ''} />
}