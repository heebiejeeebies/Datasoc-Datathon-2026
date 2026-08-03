import { useState } from 'react'
import { motion } from 'motion/react'
import { springSmooth } from '../../design/tokens'

type LeverSliderProps = {
  label: string
  value: number
  min: number
  max: number
  step: number
  formatValue: (v: number) => string
  onChange: (v: number) => void
  description?: string
}

export function LeverSlider({ label, value, min, max, step, formatValue, onChange, description }: LeverSliderProps) {
  const [dragging, setDragging] = useState(false)
  const percent = ((value - min) / (max - min)) * 100

  return (
    <div>
      <div className="mb-1 flex items-baseline justify-between gap-3">
        <label htmlFor={`lever-${label}`} className="text-sm font-medium text-[var(--color-ink)]">
          {label}
        </label>
        <span className="rounded-clay-pill px-2 py-0.5 text-xs font-medium" style={{ background: 'var(--color-wash-sky)', color: 'var(--color-wash-sky-ink)' }}>
          editable lever
        </span>
      </div>
      {description && <p className="mb-3 text-xs text-[var(--color-ink-muted)]">{description}</p>}

      <div className="relative pt-7 pb-2">
        <motion.div
          className="clay-raised-sm pointer-events-none absolute top-0 -translate-x-1/2 rounded-clay-sm px-2.5 py-1 text-xs font-semibold text-[var(--color-ink)]"
          animate={{ left: `${percent}%`, scale: dragging ? 1.08 : 1 }}
          transition={springSmooth}
        >
          {formatValue(value)}
        </motion.div>

        <div className="clay-inset-track relative h-2.5 rounded-clay-pill">
          <motion.div
            className="absolute inset-y-0 left-0 rounded-clay-pill"
            style={{ background: 'var(--color-wash-sky-ink)' }}
            animate={{ width: `${percent}%` }}
            transition={springSmooth}
          />
        </div>

        <input
          id={`lever-${label}`}
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          onPointerDown={() => setDragging(true)}
          onPointerUp={() => setDragging(false)}
          className="lever-slider-input absolute inset-x-0 top-6 h-4 w-full cursor-pointer"
        />
      </div>
    </div>
  )
}
