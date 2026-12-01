export function Loading({ label = 'Loading…' }: { label?: string }) {
  return <p className="py-10 text-muted">{label}</p>
}

export function ErrorBox({ message }: { message: string }) {
  return (
    <div className="my-10 rounded-2xl border border-line bg-surface p-5 text-sm text-muted">
      <p className="font-medium text-ink">
        This information could not be loaded right now.
      </p>
      <p className="mt-2">Technical detail: {message}</p>
    </div>
  )
}