import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-24">
      <p className="text-sm font-medium text-muted">Error 404</p>
      <h1 className="mt-2 text-3xl font-semibold sm:text-5xl">
        This page does not exist
      </h1>
      <p className="mt-4 max-w-xl text-lg text-muted">
        The page you are looking for may have moved or never existed.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link
          to="/"
          className="rounded-full bg-ink px-6 py-3 text-base font-medium text-white hover:bg-black"
        >
          Go to the homepage
        </Link>
        <Link
          to="/explore"
          className="rounded-full border border-line px-6 py-3 text-base hover:border-ink"
        >
          Explore businesses
        </Link>
      </div>
    </section>
  )
}