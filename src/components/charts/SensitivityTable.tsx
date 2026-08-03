type Column<T> = {
  header: string
  accessor: (row: T) => string
  align?: 'left' | 'right'
}

type SensitivityTableProps<T> = {
  rows: T[]
  columns: Column<T>[]
  isBaseRow: (row: T) => boolean
  isActiveRow?: (row: T) => boolean
}

export function SensitivityTable<T>({ rows, columns, isBaseRow, isActiveRow }: SensitivityTableProps<T>) {
  return (
    <table className="w-full text-sm">
      <thead>
        <tr className="border-b border-[var(--color-clay-line)] text-[var(--color-ink-muted)]">
          {columns.map((col) => (
            <th key={col.header} className={`py-2 font-medium ${col.align === 'right' ? 'text-right' : 'text-left'}`}>
              {col.header}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row, i) => {
          const base = isBaseRow(row)
          const active = isActiveRow?.(row)
          return (
            <tr
              key={i}
              className="border-b border-[var(--color-clay-line)] last:border-0"
              style={{
                background: active ? 'var(--color-wash-sky)' : base ? 'var(--color-clay-surface-sunken)' : undefined,
              }}
            >
              {columns.map((col) => (
                <td
                  key={col.header}
                  className={`py-2.5 tabular-nums text-[var(--color-ink)] ${col.align === 'right' ? 'text-right' : 'text-left'}`}
                >
                  {col.accessor(row)}
                  {base && col === columns[0] && (
                    <span className="ml-2 text-xs font-medium text-[var(--color-ink-muted)]">(base case)</span>
                  )}
                </td>
              ))}
            </tr>
          )
        })}
      </tbody>
    </table>
  )
}
