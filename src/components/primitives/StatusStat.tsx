import { AnimatedNumber } from './AnimatedNumber'

type StatusStatProps = {
  label: string
  value: number
  format?: (v: number) => string
}

export function StatusStat({ label, value, format }: StatusStatProps) {
  const good = value >= 0
  const fmt = format ?? ((v: number) => (v < 0 ? `-${Math.abs(v)}` : `${v}`))

  return (
    <div
      className="rounded-clay-sm px-3.5 py-3 text-[var(--status-ink)]"
      style={{
        background: good ? 'var(--color-status-good-bg)' : 'var(--color-status-bad-bg)',
        ['--status-ink' as string]: good ? 'var(--color-status-good-ink)' : 'var(--color-status-bad-ink)',
      }}
    >
      <p className="text-xs">{label}</p>
      <AnimatedNumber value={value} format={fmt} className="block text-lg font-semibold" />
    </div>
  )
}
