const entries = [
  { label: 'Editable input / lever', color: 'var(--color-wash-sky-ink)' },
  { label: 'Formula / reported figure', color: 'var(--color-ink)' },
  { label: 'NovaCorp data (employee master / attrition log)', color: 'var(--color-wash-sage-ink)' },
  { label: 'Proxy value', color: 'var(--color-wash-amber-ink)' },
]

/** Mirrors the source workbook's own colour legend so the register reads the same way it did in Excel. */
export function ColorLegend() {
  return (
    <ul className="flex flex-wrap gap-x-5 gap-y-2 text-xs text-[var(--color-ink-soft)]">
      {entries.map((e) => (
        <li key={e.label} className="flex items-center gap-1.5">
          <span className="inline-block h-2.5 w-2.5 rounded-full" style={{ background: e.color }} aria-hidden />
          {e.label}
        </li>
      ))}
    </ul>
  )
}
