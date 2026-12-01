import { Link } from 'react-router-dom'
import { ErrorBox, Loading } from '../components/Feedback'
import { fetchBusinesses, fetchIndustries, useLoad } from '../lib/data'

export default function Industries() {
  const state = useLoad(async () => {
    const [industries, businesses] = await Promise.all([
      fetchIndustries(),
      fetchBusinesses(),
    ])
    const counts = new Map<string, number>()
    for (const b of businesses) {
      const slug = b.industries?.slug
      if (slug) counts.set(slug, (counts.get(slug) ?? 0) + 1)
    }
    return { industries, counts }
  })

  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <h1 className="text-3xl font-semibold sm:text-5xl">Industries</h1>
      <p className="mt-4 max-w-3xl text-lg text-muted">
        Browse businesses by sector. Industry pages list the businesses in the
        directory and show rankings once enough real evidence exists.
      </p>

      {state.status === 'loading' && <Loading />}
      {state.status === 'error' && <ErrorBox message={state.message} />}

      {state.status === 'ready' && (
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {state.data.industries.map((i) => {
            const n = state.data.counts.get(i.slug) ?? 0
            return (
              <Link
                key={i.id}
                to={`/industries/${i.slug}`}
                className="rounded-2xl border border-line p-6 hover:border-ink"
              >
                <h2 className="text-lg font-semibold">{i.name}</h2>
                <p className="mt-2 text-sm text-muted">
                  {n === 0
                    ? 'No businesses added yet'
                    : `${n} ${n === 1 ? 'business' : 'businesses'} in the directory`}
                </p>
              </Link>
            )
          })}
        </div>
      )}
    </section>
  )
}