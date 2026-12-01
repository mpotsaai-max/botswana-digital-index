import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'

const questions = [
  'What do customers generally say?',
  'What are the positive experiences and the recurring complaints?',
  'Does the business respond publicly?',
  'Is its reputation improving?',
  'How much evidence supports the assessment?',
  'How recent is the data, and which sources were included?',
]

const components = [
  { name: 'Consumer sentiment', weight: '30%', note: 'Balance of positive, neutral and negative feedback' },
  { name: 'Complaint frequency and severity', weight: '20%', note: 'Recurring issues, relative to the feedback available' },
  { name: 'Business responsiveness', weight: '20%', note: 'Observable public responses and response times' },
  { name: 'Engagement and discussion quality', weight: '15%', note: 'Substantive, unique discussions, not follower counts' },
  { name: 'Reputation trend', weight: '10%', note: 'Improving, declining or stable' },
  { name: 'Digital visibility', weight: '5%', note: 'A limited measure of public digital presence' },
]

const thresholds = [
  { range: 'Fewer than 20', text: 'No numerical score. Not enough data is never treated as a poor score.' },
  { range: '20 to 49', text: 'Provisional score with low confidence.' },
  { range: '50 or more', text: 'May qualify for a full score, subject to source diversity and quality.' },
]

const promises = [
  { title: 'Payment never changes a score', text: 'Paying for a report or subscription cannot raise a score, remove criticism or alter a ranking.' },
  { title: 'No invented data', text: 'Every figure comes from stored evidence, with its sources, reporting period and last update shown.' },
  { title: 'Privacy first', text: 'BDI reports business-level findings. We do not publish private consumer information.' },
]

export default function Home() {
  const [query, setQuery] = useState('')
  const navigate = useNavigate()

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const q = query.trim()
    navigate(q ? `/explore?q=${encodeURIComponent(q)}` : '/explore')
  }

  return (
    <>
      <section className="mx-auto max-w-6xl px-4 py-16 sm:py-24">
        <p className="text-sm font-medium text-muted">
          Independent consumer intelligence for Botswana
        </p>
        <h1 className="mt-4 max-w-3xl text-4xl font-semibold leading-tight sm:text-6xl">
          Know what people are saying before you choose where to spend your
          money.
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-muted">
          Search a business to see what customers report, how the business
          responds, and how much evidence stands behind it.
        </p>

        <form onSubmit={handleSubmit} className="mt-10 flex max-w-2xl flex-col gap-3 sm:flex-row">
          <label htmlFor="search" className="sr-only">
            Search for a business
          </label>
          <input
            id="search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search a business, brand or industry"
            className="w-full rounded-full border border-line px-5 py-3 text-base outline-none focus:border-ink"
          />
          <button
            type="submit"
            className="rounded-full bg-ink px-6 py-3 text-base font-medium text-white hover:bg-black"
          >
            Search
          </button>
        </form>
        <p className="mt-3 text-sm text-muted">
          The directory is being built. Search will work once the database is
          connected.
        </p>
      </section>

      <section className="border-y border-line bg-surface">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <h2 className="text-2xl font-semibold sm:text-3xl">
            What every BDI profile helps you answer
          </h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {questions.map((q) => (
              <div key={q} className="rounded-2xl border border-line bg-white p-6">
                <p className="text-base">{q}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="text-2xl font-semibold sm:text-3xl">
          How the BDRI works
        </h2>
        <p className="mt-3 max-w-2xl text-muted">
          The Botswana Digital Reputation Index combines six components. These
          weights are a pilot methodology that will be tested and refined.
        </p>
        <div className="mt-8 overflow-x-auto rounded-2xl border border-line">
          <table className="w-full min-w-[32rem] text-left text-sm">
            <thead className="bg-surface text-muted">
              <tr>
                <th className="px-5 py-3 font-medium">Component</th>
                <th className="px-5 py-3 font-medium">Weight</th>
                <th className="px-5 py-3 font-medium">What it looks at</th>
              </tr>
            </thead>
            <tbody>
              {components.map((c) => (
                <tr key={c.name} className="border-t border-line">
                  <td className="px-5 py-3 font-medium">{c.name}</td>
                  <td className="px-5 py-3">{c.weight}</td>
                  <td className="px-5 py-3 text-muted">{c.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h3 className="mt-12 text-lg font-semibold">
          When is a score published?
        </h3>
        <p className="mt-2 max-w-2xl text-sm text-muted">
          Proposed thresholds, based on unique eligible observations in the
          reporting period. They will be validated during the pilot.
        </p>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {thresholds.map((t) => (
            <div key={t.range} className="rounded-2xl border border-line p-6">
              <p className="text-lg font-semibold">{t.range}</p>
              <p className="mt-2 text-sm text-muted">{t.text}</p>
            </div>
          ))}
        </div>
        <Link to="/methodology" className="mt-8 inline-block text-sm font-medium underline underline-offset-4">
          Read the full methodology
        </Link>
      </section>

      <section className="border-y border-line bg-surface">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <h2 className="text-2xl font-semibold sm:text-3xl">Our promises</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {promises.map((p) => (
              <div key={p.title} className="rounded-2xl border border-line bg-white p-6">
                <h3 className="text-lg font-semibold">{p.title}</h3>
                <p className="mt-2 text-sm text-muted">{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="rounded-2xl border border-line p-8 sm:p-12">
          <h2 className="text-2xl font-semibold sm:text-3xl">For businesses</h2>
          <p className="mt-3 max-w-2xl text-muted">
            Understand what customers are saying across eligible public sources,
            spot recurring problems, and benchmark against competitors.
            Reports are optional and never affect your public score.
          </p>
          <Link
            to="/business"
            className="mt-6 inline-block rounded-full bg-ink px-6 py-3 text-base font-medium text-white hover:bg-black"
          >
            Learn about business reports
          </Link>
        </div>
      </section>
    </>
  )
}