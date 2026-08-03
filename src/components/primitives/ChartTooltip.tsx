type ChartTooltipProps = {
  active?: boolean
  label?: string
  rows?: { name: string; value: string; color?: string }[]
}

/** Clay-styled Recharts tooltip content — pass `rows` pre-formatted so the tooltip stays a pure presentational component. */
export function ChartTooltip({ active, label, rows }: ChartTooltipProps) {
  if (!active || !rows?.length) return null

  return (
    <div className="clay-raised-sm rounded-clay-sm px-3.5 py-3 text-sm">
      {label && <p className="mb-1.5 font-semibold text-[var(--color-ink)]">{label}</p>}
      <div className="flex flex-col gap-1">
        {rows.map((row) => (
          <div key={row.name} className="flex items-center gap-2 text-[var(--color-ink-soft)]">
            {row.color && (
              <span className="inline-block h-2 w-2 rounded-full" style={{ background: row.color }} aria-hidden />
            )}
            <span>{row.name}</span>
            <span className="ml-auto font-medium text-[var(--color-ink)]">{row.value}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
