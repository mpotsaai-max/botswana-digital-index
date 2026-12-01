import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'

type Industry = {
  id: string
  name: string
  slug: string
  description: string | null
}

type Status = 'loading' | 'ready' | 'error' | 'unconfigured'

export default function Industries() {
  const [industries, setIndustries] = useState<Industry[]>([])
  const [status, setStatus] = useState<Status>(
    supabase ? 'loading' : 'unconfigured',
  )

  useEffect(() => {
    if (!supabase) return
    let cancelled = false

    supabase
      .from('industries')
      .select('id, name, slug, description')
      .order('name')
      .then(({ data, error }) => {
        if (cancelled) return
        if (error) {
          setStatus('error')
          return
        }
        setIndustries(data ?? [])
        setStatus('ready')
      })

    return () => {
      cancelled = true
    }
  }, [])

  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <h1 className="text-3xl font-semibold sm:text-4xl">Industries</h1>
      <p className="mt-4 max-w-2xl text-lg text-muted">
        Browse businesses by sector. Industry pages will show businesses and
        rankings once enough real evidence has been collected.
      </p>

      {status === 'loading' && (
        <p className="mt-10 text-muted">Loading industries…</p>
      )}

      {status === 'unconfigured' && (
        <p className="mt-10 text-muted">
          The website is not connected to the database yet.
        </p>
      )}

      {status === 'error' && (
        <p className="mt-10 text-muted">
          Industries could not be loaded right now. Please try again later.
        </p>
      )}

      {status === 'ready' && industries.length === 0 && (
        <p className="mt-10 text-muted">No industries have been added yet.</p>
      )}

      {status === 'ready' && industries.length > 0 && (
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {industries.map((i) => (
            <div key={i.id} className="rounded-2xl border border-line p-6">
              <h2 className="text-lg font-semibold">{i.name}</h2>
              {i.description && (
                <p className="mt-2 text-sm text-muted">{i.description}</p>
              )}
            </div>
          ))}
        </div>
      )}
    </section>
  )
}