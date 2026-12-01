import type { ReactNode } from 'react'

export type Section = {
  heading: string
  paragraphs?: string[]
  bullets?: string[]
  table?: { head: string[]; rows: string[][] }
}

type Props = {
  eyebrow?: string
  title: string
  intro: string
  notice?: string
  sections: Section[]
  footer?: ReactNode
}

function slugify(text: string) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}

export default function InfoPage({
  eyebrow,
  title,
  intro,
  notice,
  sections,
  footer,
}: Props) {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16">
      {eyebrow && <p className="text-sm font-medium text-muted">{eyebrow}</p>}
      <h1 className="mt-2 text-3xl font-semibold sm:text-5xl">{title}</h1>
      <p className="mt-5 max-w-3xl text-lg text-muted">{intro}</p>

      {notice && (
        <div className="mt-8 max-w-3xl rounded-2xl border border-line bg-surface p-5 text-sm text-muted">
          {notice}
        </div>
      )}

      <div className="mt-12 grid gap-12 lg:grid-cols-[14rem_1fr]">
        <nav aria-label="On this page" className="hidden lg:block">
          <div className="sticky top-24">
            <p className="text-sm font-semibold">On this page</p>
            <ul className="mt-3 space-y-2 text-sm">
              {sections.map((s) => (
                <li key={s.heading}>
                  <a
                    href={`#${slugify(s.heading)}`}
                    className="text-muted hover:text-ink"
                  >
                    {s.heading}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </nav>

        <div className="max-w-3xl space-y-12">
          {sections.map((s) => (
            <section
              key={s.heading}
              id={slugify(s.heading)}
              className="scroll-mt-24"
            >
              <h2 className="text-2xl font-semibold">{s.heading}</h2>

              {s.paragraphs?.map((p) => (
                <p key={p} className="mt-4 leading-relaxed">
                  {p}
                </p>
              ))}

              {s.bullets && (
                <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed">
                  {s.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              )}

              {s.table && (
                <div className="mt-5 overflow-x-auto rounded-2xl border border-line">
                  <table className="w-full min-w-[28rem] text-left text-sm">
                    <thead className="bg-surface text-muted">
                      <tr>
                        {s.table.head.map((h) => (
                          <th key={h} className="px-4 py-3 font-medium">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {s.table.rows.map((row) => (
                        <tr key={row[0]} className="border-t border-line">
                          {row.map((cell, i) => (
                            <td
                              key={i}
                              className={`px-4 py-3 ${i === 0 ? 'font-medium' : 'text-muted'}`}
                            >
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>
          ))}
          {footer}
        </div>
      </div>
    </div>
  )
}