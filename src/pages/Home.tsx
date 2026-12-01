import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  BadgeCheck,
  Building2,
  Car,
  Fuel,
  Gauge,
  GraduationCap,
  HeartPulse,
  Hotel,
  Landmark,
  Layers,
  Lock,
  Scale,
  Search,
  ShieldCheck,
  ShoppingCart,
  Smartphone,
  UtensilsCrossed,
  Wifi,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { Donut } from '../components/charts'
import DirectoryInsights from '../components/DirectoryInsights'
import HeroVisual from '../components/HeroVisual'
import { fetchIndustries, useLoad } from '../lib/data'

const industryIcons: Record<string, LucideIcon> = {
  'banking-financial-services': Landmark,
  telecommunications: Smartphone,
  'fuel-retail-energy': Fuel,
  'supermarkets-retail': ShoppingCart,
  hospitality: Hotel,
  'restaurants-food': UtensilsCrossed,
  automotive: Car,
  insurance: ShieldCheck,
  healthcare: HeartPulse,
  'internet-providers': Wifi,
  'property-construction': Building2,
  'education-training': GraduationCap,
}

const popular = [
  { label: 'Banks', to: '/industries/banking-financial-services' },
  { label: 'Telecommunications', to: '/industries/telecommunications' },
  { label: 'Supermarkets', to: '/industries/supermarkets-retail' },
  { label: 'Fuel retail', to: '/industries/fuel-retail-energy' },
  { label: 'Insurance', to: '/industries/insurance' },
]

const trust = [
  { icon: Scale, text: 'Payment never changes a score' },
  { icon: BadgeCheck, text: 'Evidence shown on every profile' },
  { icon: Lock, text: 'Business-level, privacy-first' },
  { icon: Landmark, text: 'Built for Botswana' },
]

const steps = [
  {
    icon: Search,
    title: 'Collect permitted evidence',
    text: 'BDI gathers public feedback only from sources it is permitted to use, and records where each piece came from.',
  },
  {
    icon: Layers,
    title: 'Match and classify',
    text: 'Feedback is matched to the right business and branch, de-duplicated and classified by sentiment and complaint topic. People review uncertain matches.',
  },
  {
    icon: Gauge,
    title: 'Score and explain',
    text: 'Where enough evidence exists, BDI calculates a BDRI score and shows the evidence, sources, period and confidence behind it.',
  },
]

const weights = [
  { label: 'Consumer sentiment', value: 30, color: '#0f766e' },
  { label: 'Complaint frequency and severity', value: 20, color: '#2a9d8f' },
  { label: 'Business responsiveness', value: 20, color: '#5cc8bc' },
  { label: 'Engagement and discussion quality', value: 15, color: '#9fe0d8' },
  { label: 'Reputation trend', value: 10, color: '#6b7280' },
  { label: 'Digital visibility', value: 5, color: '#c4c8cc' },
]

const levels = [
  { range: 'Fewer than 20', text: 'No numerical score. Not enough data is never treated as a poor score.', fill: 15 },
  { range: '20 to 49', text: 'Provisional score with low confidence.', fill: 55 },
  { range: '50 or more', text: 'May qualify for a full score, subject to source diversity and quality.', fill: 100 },
]

const promises = [
  { icon: Scale, title: 'Payment never changes a score', text: 'Paying for a report or subscription cannot raise a score, remove criticism or alter a ranking.' },
  { icon: BadgeCheck, title: 'No invented data', text: 'Every figure comes from stored evidence, with its sources, reporting period and last update shown.' },
  { icon: Lock, title: 'Privacy first', text: 'BDI reports business-level findings. We do not publish private consumer information.' },
]

export default function Home() {
  const [query, setQuery] = useState('')
  const navigate = useNavigate()
  const industries = useLoad(fetchIndustries)

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const q = query.trim()
    navigate(q ? `/explore?q=${encodeURIComponent(q)}` : '/explore')
  }

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="bg-dots absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 sm:py-24 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="fade-up">
            <p className="inline-block rounded-full border border-line bg-white px-4 py-1.5 text-sm text-muted">
              Independent consumer intelligence for Botswana
            </p>
            <h1 className="mt-6 text-4xl font-semibold leading-[1.05] sm:text-6xl">
              Know what people are saying before you choose where to spend your{' '}
              <span className="text-accent">money.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg text-muted">
              Search a business to see what customers report, how the business
              responds, and exactly how much evidence stands behind it.
            </p>

            <form
              onSubmit={handleSubmit}
              className="mt-9 flex max-w-xl flex-col gap-3 sm:flex-row"
            >
              <label htmlFor="search" className="sr-only">
                Search for a business
              </label>
              <input
                id="search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search a business, brand or industry"
                className="w-full rounded-full border border-line bg-white px-5 py-3.5 text-base shadow-sm outline-none focus:border-ink"
              />
              <button
                type="submit"
                className="rounded-full bg-ink px-7 py-3.5 text-base font-medium text-white transition hover:bg-black"
              >
                Search
              </button>
            </form>

            <div className="mt-5 flex flex-wrap items-center gap-2 text-sm">
              <span className="text-muted">Popular:</span>
              {popular.map((p) => (
                <Link
                  key={p.to}
                  to={p.to}
                  className="rounded-full border border-line bg-white px-3 py-1 transition hover:border-ink"
                >
                  {p.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="fade-up-delay">
            <HeroVisual />
          </div>
        </div>
      </section>

      {/* Trust strip */}
      <section className="border-y border-line bg-surface">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 py-8 sm:grid-cols-2 lg:grid-cols-4">
          {trust.map(({ icon: Icon, text }) => (
            <div key={text} className="flex items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line bg-white">
                <Icon className="h-5 w-5" />
              </span>
              <p className="text-sm font-medium">{text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="mx-auto max-w-6xl px-4 py-20">
        <h2 className="text-2xl font-semibold sm:text-4xl">How BDI works</h2>
        <p className="mt-3 max-w-2xl text-muted">
          A transparent process from public feedback to an evidence-backed
          view of consumer experience. Collection begins as source permissions
          are confirmed.
        </p>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {steps.map(({ icon: Icon, title, text }, index) => (
            <div
              key={title}
              className="rounded-2xl border border-line p-6 transition hover:-translate-y-1 hover:border-ink"
            >
              <div className="flex items-center justify-between">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-surface">
                  <Icon className="h-5 w-5" />
                </span>
                <span className="text-sm text-muted">0{index + 1}</span>
              </div>
              <h3 className="mt-6 text-lg font-semibold">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Live directory insights */}
      <section className="border-y border-line bg-surface">
        <div className="mx-auto max-w-6xl px-4 py-20">
          <h2 className="text-2xl font-semibold sm:text-4xl">
            The directory today
          </h2>
          <p className="mt-3 max-w-2xl text-muted">
            Calculated live from the BDI directory. Reputation and sentiment
            insights will appear as real evidence is collected.
          </p>
          <div className="mt-10">
            <DirectoryInsights />
          </div>
        </div>
      </section>

      {/* Industries */}
      <section className="mx-auto max-w-6xl px-4 py-20">
        <h2 className="text-2xl font-semibold sm:text-4xl">Browse by industry</h2>
        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {industries.status === 'ready' &&
            industries.data.map((i) => {
              const Icon = industryIcons[i.slug] ?? Building2
              return (
                <Link
                  key={i.id}
                  to={`/industries/${i.slug}`}
                  className="flex items-center gap-3 rounded-2xl border border-line p-4 transition hover:-translate-y-0.5 hover:border-ink"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-surface">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="text-sm font-medium">{i.name}</span>
                </Link>
              )
            })}
        </div>
      </section>

      {/* BDRI */}
      <section className="border-y border-line bg-surface">
        <div className="mx-auto grid max-w-6xl gap-12 px-4 py-20 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-semibold sm:text-4xl">
              How the BDRI works
            </h2>
            <p className="mt-3 text-muted">
              The Botswana Digital Reputation Index combines six components.
              These weights are a pilot methodology that will be tested and
              refined.
            </p>
            <div className="mt-8 rounded-2xl border border-line bg-white p-6">
              <Donut parts={weights} centerLabel="six components" />
            </div>
            <Link
              to="/methodology"
              className="mt-6 inline-block text-sm font-medium underline underline-offset-4"
            >
              Read the full methodology
            </Link>
          </div>

          <div>
            <h3 className="text-xl font-semibold">When is a score published?</h3>
            <p className="mt-2 text-sm text-muted">
              Proposed thresholds, based on unique eligible observations in the
              reporting period. They will be validated during the pilot.
            </p>
            <div className="mt-6 space-y-4">
              {levels.map((l) => (
                <div key={l.range} className="rounded-2xl border border-line bg-white p-5">
                  <div className="flex items-baseline justify-between gap-4">
                    <p className="text-lg font-semibold">{l.range}</p>
                    <p className="text-xs text-muted">observations</p>
                  </div>
                  <div className="mt-3 h-2 rounded-full bg-surface">
                    <div
                      className="h-2 rounded-full bg-accent"
                      style={{ width: `${l.fill}%` }}
                    />
                  </div>
                  <p className="mt-3 text-sm text-muted">{l.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Promises */}
      <section className="mx-auto max-w-6xl px-4 py-20">
        <h2 className="text-2xl font-semibold sm:text-4xl">Our promises</h2>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {promises.map(({ icon: Icon, title, text }) => (
            <div key={title} className="rounded-2xl border border-line p-6">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-surface">
                <Icon className="h-5 w-5" />
              </span>
              <h3 className="mt-5 text-lg font-semibold">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Business call to action */}
      <section className="mx-auto max-w-6xl px-4 pb-20">
        <div className="grid gap-8 rounded-3xl border border-line bg-surface p-8 sm:p-12 lg:grid-cols-[1.4fr_1fr] lg:items-center">
          <div>
            <h2 className="text-2xl font-semibold sm:text-4xl">
              For businesses
            </h2>
            <p className="mt-3 max-w-xl text-muted">
              Understand what customers are saying across eligible public
              sources, spot recurring problems, and benchmark against
              competitors. Reports are optional and never affect your public
              score.
            </p>
          </div>
          <div className="lg:text-right">
            <Link
              to="/business"
              className="inline-block rounded-full bg-ink px-7 py-3.5 text-base font-medium text-white transition hover:bg-black"
            >
              Learn about business reports
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}