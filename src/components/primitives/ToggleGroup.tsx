import { motion } from 'motion/react'
import { springSmooth } from '../../design/tokens'

type Option<T extends string> = { value: T; label: string }

type ToggleGroupProps<T extends string> = {
  options: Option<T>[]
  value: T
  onChange: (value: T) => void
  layoutId: string
}

export function ToggleGroup<T extends string>({ options, value, onChange, layoutId }: ToggleGroupProps<T>) {
  return (
    <div className="clay-sunken inline-flex gap-1 rounded-clay-pill p-1" role="tablist">
      {options.map((opt) => (
        <button
          key={opt.value}
          role="tab"
          aria-selected={opt.value === value}
          onClick={() => onChange(opt.value)}
          className="relative rounded-clay-pill px-3.5 py-1.5 text-sm font-medium"
        >
          {opt.value === value && (
            <motion.span
              layoutId={layoutId}
              className="clay-raised-sm absolute inset-0 rounded-clay-pill"
              transition={springSmooth}
            />
          )}
          <span
            className={`relative z-10 ${opt.value === value ? 'text-[var(--color-ink)]' : 'text-[var(--color-ink-muted)]'}`}
          >
            {opt.label}
          </span>
        </button>
      ))}
    </div>
  )
}
