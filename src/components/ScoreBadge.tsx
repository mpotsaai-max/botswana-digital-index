import type { Score } from '../lib/data'

type Props = { score: Score | null | undefined; size?: 'sm' | 'lg' }

export default function ScoreBadge({ score, size = 'sm' }: Props) {
  const big = size === 'lg'

  if (!score || score.status === 'insufficient_evidence' || score.score === null) {
    return (
      <span
        className={`inline-block rounded-full border border-line bg-surface text-muted ${
          big ? 'px-4 py-2 text-base' : 'px-3 py-1 text-xs'
        }`}
      >
        Not enough evidence yet
      </span>
    )
  }

  const provisional = score.status === 'provisional'
  return (
    <span
      className={`inline-flex items-baseline gap-2 rounded-full border border-line ${
        big ? 'px-4 py-2' : 'px-3 py-1'
      }`}
    >
      <span className={`font-semibold ${big ? 'text-2xl' : 'text-sm'}`}>
        {score.score}
      </span>
      <span className="text-xs text-muted">
        / 100
        {provisional ? ' · provisional' : ''}
        {score.confidence ? ` · ${score.confidence} confidence` : ''}
      </span>
    </span>
  )
}