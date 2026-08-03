import { CircleAlert } from 'lucide-react'

type ProxyFlagBadgeProps = {
  label?: string
}

/** Flags a value that is a proxy/estimate, mirroring the workbook's own "yellow fill = proxy value" convention. */
export function ProxyFlagBadge({ label = 'Proxy value' }: ProxyFlagBadgeProps) {
  return (
    <span
      className="inline-flex items-center gap-1 rounded-clay-pill px-2.5 py-1 text-xs font-medium"
      style={{ background: 'var(--color-wash-amber)', color: 'var(--color-wash-amber-ink)' }}
    >
      <CircleAlert size={13} aria-hidden />
      {label}
    </span>
  )
}
