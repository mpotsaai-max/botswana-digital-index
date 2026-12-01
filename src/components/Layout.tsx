import { useState } from 'react'
import { Link, NavLink, Outlet } from 'react-router-dom'

const links = [
  { to: '/explore', label: 'Explore Businesses' },
  { to: '/rankings', label: 'Rankings' },
  { to: '/industries', label: 'Industries' },
  { to: '/compare', label: 'Compare' },
  { to: '/insights', label: 'Consumer Insights' },
  { to: '/about', label: 'About' },
  { to: '/methodology', label: 'Methodology' },
]

function linkClass({ isActive }: { isActive: boolean }) {
  return isActive
    ? 'text-sm font-medium text-ink'
    : 'text-sm text-muted hover:text-ink'
}

export default function Layout() {
  const [open, setOpen] = useState(false)

  return (
    <div className="flex min-h-screen flex-col bg-white text-ink">
      <header className="sticky top-0 z-20 border-b border-line bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          <Link
            to="/"
            onClick={() => setOpen(false)}
            className="flex items-baseline gap-2"
          >
            <span className="text-xl font-semibold tracking-tight">BDI</span>
            <span className="hidden text-sm text-muted sm:inline">
              Botswana Digital Index
            </span>
          </Link>

          <nav className="hidden items-center gap-6 xl:flex">
            {links.map((l) => (
              <NavLink key={l.to} to={l.to} className={linkClass}>
                {l.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              to="/sign-in"
              className="rounded-full bg-ink px-4 py-2 text-sm font-medium text-white hover:bg-black"
            >
              Sign in
            </Link>
            <button
              type="button"
              aria-expanded={open}
              aria-label="Toggle menu"
              onClick={() => setOpen(!open)}
              className="rounded-full border border-line px-4 py-2 text-sm xl:hidden"
            >
              {open ? 'Close' : 'Menu'}
            </button>
          </div>
        </div>

        {open && (
          <nav className="border-t border-line bg-white xl:hidden">
            <div className="mx-auto flex max-w-6xl flex-col px-4 py-2">
              {links.map((l) => (
                <NavLink
                  key={l.to}
                  to={l.to}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    `border-b border-line py-3 text-base last:border-b-0 ${
                      isActive ? 'font-medium text-ink' : 'text-muted'
                    }`
                  }
                >
                  {l.label}
                </NavLink>
              ))}
            </div>
          </nav>
        )}
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="border-t border-line bg-surface">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 md:grid-cols-3">
          <div>
            <p className="text-lg font-semibold">Botswana Digital Index</p>
            <p className="mt-3 text-sm text-muted">
              Know what people are saying before you choose where to spend your
              money.
            </p>
          </div>
          <div>
            <p className="text-sm font-semibold">Explore</p>
            <ul className="mt-3 space-y-2 text-sm text-muted">
              <li><Link className="hover:text-ink" to="/explore">Explore Businesses</Link></li>
              <li><Link className="hover:text-ink" to="/rankings">Rankings</Link></li>
              <li><Link className="hover:text-ink" to="/industries">Industries</Link></li>
              <li><Link className="hover:text-ink" to="/compare">Compare</Link></li>
              <li><Link className="hover:text-ink" to="/business">For Businesses</Link></li>
            </ul>
          </div>
          <div>
            <p className="text-sm font-semibold">Trust and transparency</p>
            <ul className="mt-3 space-y-2 text-sm text-muted">
              <li><Link className="hover:text-ink" to="/methodology">Methodology</Link></li>
              <li><Link className="hover:text-ink" to="/privacy">Privacy Notice</Link></li>
              <li><Link className="hover:text-ink" to="/corrections">Corrections and Disputes</Link></li>
              <li><Link className="hover:text-ink" to="/about">About BDI</Link></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-line">
          <p className="mx-auto max-w-6xl px-4 py-5 text-xs text-muted">
            BDI provides decision support, not guarantees. Scores are shown only
            where enough evidence exists. © {new Date().getFullYear()} Botswana
            Digital Index.
          </p>
        </div>
      </footer>
    </div>
  )
}