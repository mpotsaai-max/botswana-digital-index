type Props = { title: string; description: string }

export default function Placeholder({ title, description }: Props) {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <h1 className="text-3xl font-semibold sm:text-4xl">{title}</h1>
      <p className="mt-4 max-w-2xl text-lg text-muted">{description}</p>
      <p className="mt-8 inline-block rounded-full border border-line px-4 py-2 text-sm text-muted">
        Coming in a later build stage
      </p>
    </section>
  )
}