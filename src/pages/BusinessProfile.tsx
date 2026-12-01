import { Link, useParams } from 'react-router-dom'
import ScoreBadge from '../components/ScoreBadge'
import { ErrorBox, Loading } from '../components/Feedback'
import {
  fetchBusinessBySlug,
  fetchLatestScore,
  formatDate,
  hasPublicScore,
  useLoad,
} from '../lib/data'

function Profile({ slug }: { slug: string }) {
  const state = useLoad(async () => {
    const business = await fetchBusinessBySlug(slug)
    const score = business ? await fetchLatestScore(business.id) : null
    return { business, score }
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

  const { business, score } = state.data

  if (!business) {
    return (
      <section className="mx-auto max-w-6xl px-4 py-16">
        <h1 className="text-3xl font-semibold">Business not found</h1>
        <p className="mt-4 text-muted">
          This business is not in the BDI directory.
        </p>
        <Link
          to="/explore"
          className="mt-6 inline-block text-sm font-medium underline underline-offset-4"
        >
          Back to Explore
        </Link>
      </section>
    )
  }

  const scored = hasPublicScore(score)
  const provisional = score?.status === 'provisional'
  const period =
    score && formatDate(score.period_start) && formatDate(score.period_end)
      ? `${formatDate(score.period_start)} to ${formatDate(score.period_end)}`
      : 'Not yet available'

  const experience = [
    'Positive themes',
    'Common complaints',
    'Emerging issues',
    'Public response performance',
  ]

  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <nav className="text-sm text-muted">
        <Link to="/explore" className="hover:text-ink">
          Explore
        </Link>
        {business.industries && (
          <>
            {' / '}
            <Link
              to={`/industries/${business.industries.slug}`}
              className="hover:text-ink"
            >
              {business.industries.name}
            </Link>
          </>
        )}
      </nav>

      <h1 className="mt-4 text-3xl font-semibold sm:text-5xl">
        {business.name}
      </h1>
      {business.trading_name && business.trading_name !== business.name && (
        <p className="mt-2 text-muted">Trading as {business.trading_name}</p>
      )}

      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-line p-5">
          <p className="text-sm text-muted">Industry</p>
          <p className="mt-1 font-medium">
            {business.industries?.name ?? 'Not yet set'}
          </p>
        </div>
        <div className="rounded-2xl border border-line p-5">
          <p className="text-sm text-muted">Location</p>
          <p className="mt-1 font-medium">
            {business.city ?? 'Not yet recorded'}
          </p>
        </div>
        <div className="rounded-2xl border border-line p-5">
          <p className="text-sm text-muted">Official website</p>
          <p className="mt-1 font-medium">
            {business.website ? (
              <a
                href={business.website}
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4"
              >
                {business.website.replace(/^https?:\/\/(www\.)?/, '')}
              </a>
            ) : (
              'Not yet verified'
            )}
          </p>
        </div>
      </div>

      <h2 className="mt-14 text-2xl font-semibold">Reputation</h2>
      <div className="mt-5 rounded-2xl border border-line p-6">
        <ScoreBadge score={score} size="lg" />
        <p className="mt-4 max-w-3xl text-muted">
          {!scored &&
            'BDI has not published a score for this business yet. A score needs at least 20 unique, eligible observations in the reporting period, and a full score needs 50 or more from a range of sources. Not enough evidence is not a poor score.'}
          {scored &&
            provisional &&
            'This is a provisional score based on limited evidence (20 to 49 unique observations). Please treat it with caution.'}
          {scored &&
            !provisional &&
            'This score is based on the evidence shown below and follows the published methodology version.'}
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-4">
          <div>
            <p className="text-sm text-muted">Unique observations</p>
            <p className="mt-1 text-xl font-semibold">
              {score?.unique_observation_count ?? 0}
            </p>
          </div>
          <div>
            <p className="text-sm text-muted">Sources included</p>
            <p className="mt-1 text-xl font-semibold">
              {score?.source_count ?? 0}
            </p>
          </div>
          <div>
            <p className="text-sm text-muted">Reporting period</p>
            <p className="mt-1 text-sm font-medium">{period}</p>
          </div>
          <div>
            <p className="text-sm text-muted">Score last calculated</p>
            <p className="mt-1 text-sm font-medium">
              {formatDate(score?.calculated_at) ?? 'Not yet calculated'}
            </p>
          </div>
        </div>
      </div>

      <h2 className="mt-14 text-2xl font-semibold">Consumer experience</h2>
      <p className="mt-2 max-w-3xl text-muted">
        These findings appear only when they are supported by enough real,
        eligible evidence.
      </p>
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        {experience.map((item) => (
          <div key={item} className="rounded-2xl border border-line p-5">
            <p className="font-medium">{item}</p>
            <p className="mt-1 text-sm text-muted">
              Not yet available. No eligible evidence has been analysed for this
              business.
            </p>
          </div>
        ))}
      </div>

      <h2 className="mt-14 text-2xl font-semibold">Compare</h2>
      <p className="mt-2 text-muted">
        <Link
          to={`/compare?a=${business.slug}`}
          className="font-medium underline underline-offset-4"
        >
          Compare {business.name} with other businesses
        </Link>
      </p>

      <h2 className="mt-14 text-2xl font-semibold">Transparency</h2>
      <ul className="mt-4 max-w-3xl list-disc space-y-2 pl-5 text-muted">
        <li>
          Directory record source:{' '}
          {business.discovery_source ?? 'Not recorded'}.
        </li>
        <li>
          Directory record last updated: {formatDate(business.updated_at)}.
        </li>
        <li>
          Evidence sources: none have contributed to this profile yet.
        </li>
        <li>
          Read how scores are calculated in the{' '}
          <Link to="/methodology" className="underline underline-offset-4">
            methodology
          </Link>
          .
        </li>
        <li>
          Something wrong on this profile? See{' '}
          <Link to="/corrections" className="underline underline-offset-4">
            Corrections and Disputes
          </Link>
          .
        </li>
      </ul>

      <p className="mt-10 max-w-3xl text-sm text-muted">
        BDI provides decision support, not guarantees. Findings describe what
        public feedback indicates, within the limits of the available evidence.
      </p>
    </section>
  )
}

export default function BusinessProfile() {
  const { slug } = useParams()
  return <Profile key={slug} slug={slug ?? ''} />
}