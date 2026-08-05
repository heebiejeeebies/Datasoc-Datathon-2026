import { Fragment } from 'react'
import { motion } from 'motion/react'
import { sequentialScale, sequentialTextIsLight } from '../../design/chartPalette'
import { springSnappy } from '../../design/tokens'

type SensitivityHeatmapProps = {
  rowLabels: string[]
  colLabels: string[]
  cellValues: number[][]
  baseCell: { row: number; col: number }
  activeCell?: { row: number; col: number }
  valueFormatter: (v: number) => string
  rowAxisLabel: string
  colAxisLabel: string
  /** Lets a cell drive the levers that produced this grid, not just reflect them. */
  onCellSelect?: (rowIdx: number, colIdx: number) => void
}

export function SensitivityHeatmap({
  rowLabels,
  colLabels,
  cellValues,
  baseCell,
  activeCell,
  valueFormatter,
  rowAxisLabel,
  colAxisLabel,
  onCellSelect,
}: SensitivityHeatmapProps) {
  const flat = cellValues.flat()
  const min = Math.min(...flat)
  const max = Math.max(...flat)

  return (
    <div className="w-full overflow-x-auto">
      <div className="mb-2 text-center text-xs font-medium text-[var(--color-ink-muted)]">{colAxisLabel}</div>
      <div className="flex">
        <div className="flex w-6 shrink-0 flex-col justify-center">
          <div
            className="flex h-full items-center justify-center text-xs font-medium whitespace-nowrap text-[var(--color-ink-muted)]"
            style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
          >
            {rowAxisLabel}
          </div>
        </div>

        <div className="min-w-0 flex-1">
          <div
            className="grid gap-1"
            style={{ gridTemplateColumns: `56px repeat(${colLabels.length}, minmax(44px, 1fr))` }}
          >
            <div />
            {colLabels.map((c) => (
              <div key={c} className="pb-1 text-center text-xs font-medium text-[var(--color-ink-muted)]">
                {c}
              </div>
            ))}

            {rowLabels.map((rowLabel, rowIdx) => (
              <Fragment key={rowLabel}>
                <div className="flex items-center justify-end pr-2 text-xs font-medium text-[var(--color-ink-muted)]">
                  {rowLabel}
                </div>
                {cellValues[rowIdx].map((value, colIdx) => {
                  const isBase = baseCell.row === rowIdx && baseCell.col === colIdx
                  const isActive = activeCell && activeCell.row === rowIdx && activeCell.col === colIdx
                  const bg = sequentialScale(value, min, max)
                  const lightText = sequentialTextIsLight(value, min, max)
                  return (
                    <motion.button
                      key={`${rowIdx}-${colIdx}`}
                      type="button"
                      onClick={() => onCellSelect?.(rowIdx, colIdx)}
                      disabled={!onCellSelect}
                      className="relative flex aspect-[4/3] items-center justify-center rounded-clay-sm text-xs font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-wash-sky-ink)] disabled:cursor-default"
                      style={{
                        background: bg,
                        color: lightText ? '#fff' : 'var(--color-ink)',
                        boxShadow: isBase
                          ? 'inset 0 0 0 2px var(--color-ink)'
                          : isActive
                            ? 'inset 0 0 0 2px var(--color-wash-sky-ink)'
                            : 'none',
                        cursor: onCellSelect ? 'pointer' : 'default',
                      }}
                      whileHover={onCellSelect ? { scale: 1.06 } : undefined}
                      whileTap={onCellSelect ? { scale: 0.94 } : undefined}
                      transition={springSnappy}
                      title={`${rowLabel} x ${colLabels[colIdx]}: ${valueFormatter(value)}`}
                    >
                      {valueFormatter(value)}
                    </motion.button>
                  )
                })}
              </Fragment>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-[var(--color-ink-muted)]">
        <span className="flex items-center gap-1.5">
          <span
            className="inline-block h-3 w-3 rounded-[3px]"
            style={{ background: 'var(--color-clay-surface-sunken)', outline: '2px solid var(--color-ink)', outlineOffset: -1 }}
          />
          Workbook base case
        </span>
        {activeCell && (
          <span className="flex items-center gap-1.5">
            <span
              className="inline-block h-3 w-3 rounded-[3px]"
              style={{
                background: 'var(--color-clay-surface-sunken)',
                outline: '2px solid var(--color-wash-sky-ink)',
                outlineOffset: -1,
              }}
            />
            Nearest to your levers
          </span>
        )}
      </div>
    </div>
  )
}
