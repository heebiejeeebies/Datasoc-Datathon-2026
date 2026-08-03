import { useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { Search, ChevronDown } from 'lucide-react'
import { SectionContainer } from '../layout/SectionContainer'
import { SectionHeading } from '../layout/SectionHeading'
import { ClayCard } from '../primitives/ClayCard'
import { ColorLegend } from '../primitives/ColorLegend'
import { staggerItem, springSmooth } from '../../design/tokens'
import { assumptions, type Assumption, type AssumptionType } from '../../data/assumptions'

const typeInk: Record<AssumptionType, string> = {
  assumption: 'var(--color-wash-sky-ink)',
  reported: 'var(--color-ink)',
  data: 'var(--color-wash-sage-ink)',
}

export function AssumptionsSection() {
  const [query, setQuery] = useState('')
  const [expandedId, setExpandedId] = useState<string | null>(null)

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return assumptions
    return assumptions.filter(
      (a) => a.label.toLowerCase().includes(q) || a.id.toLowerCase().includes(q) || a.source.toLowerCase().includes(q),
    )
  }, [query])

  return (
    <SectionContainer id="assumptions" className="mx-auto max-w-6xl px-6 py-16">
      <SectionHeading
        eyebrow="Reference"
        title="Assumptions register"
        accent="amber"
        description="Every lever behind the models above, A1-A30, with its source. Blue = editable input you can adjust live above; green = NovaCorp's own uploaded data; the rest are figures reported directly in the FY2025 Annual Report."
      />

      <motion.div variants={staggerItem} className="mb-5 flex flex-wrap items-center justify-between gap-4">
        <ColorLegend />
        <div className="clay-sunken flex items-center gap-2 rounded-clay-pill px-4 py-2">
          <Search size={15} className="text-[var(--color-ink-muted)]" aria-hidden />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search assumptions…"
            className="w-48 bg-transparent text-sm text-[var(--color-ink)] outline-none placeholder:text-[var(--color-ink-muted)]"
            aria-label="Search assumptions register"
          />
        </div>
      </motion.div>

      <motion.div variants={staggerItem}>
        <ClayCard padding="lg">
          <div className="flex flex-col">
            {filtered.map((a) => (
              <AssumptionRow
                key={a.id}
                assumption={a}
                expanded={expandedId === a.id}
                onToggle={() => setExpandedId(expandedId === a.id ? null : a.id)}
              />
            ))}
            {filtered.length === 0 && (
              <p className="py-8 text-center text-sm text-[var(--color-ink-muted)]">No assumptions match "{query}".</p>
            )}
          </div>
        </ClayCard>
      </motion.div>
    </SectionContainer>
  )
}

function AssumptionRow({
  assumption,
  expanded,
  onToggle,
}: {
  assumption: Assumption
  expanded: boolean
  onToggle: () => void
}) {
  return (
    <div className="border-b border-[var(--color-clay-line)] last:border-0">
      <button
        onClick={onToggle}
        aria-expanded={expanded}
        className="flex w-full items-center gap-4 py-3.5 text-left"
      >
        <span
          className="w-9 shrink-0 rounded-clay-pill px-1.5 py-0.5 text-center text-[10px] font-semibold"
          style={{ background: 'var(--color-clay-surface-sunken)', color: typeInk[assumption.type] }}
        >
          {assumption.id}
        </span>
        <span className="flex-1 text-sm text-[var(--color-ink)]">{assumption.label}</span>
        <span className="shrink-0 text-sm font-medium tabular-nums text-[var(--color-ink)]">{assumption.value}</span>
        <span className="hidden w-28 shrink-0 text-right text-xs text-[var(--color-ink-muted)] sm:block">
          {assumption.unit}
        </span>
        <motion.span animate={{ rotate: expanded ? 180 : 0 }} transition={springSmooth} className="shrink-0">
          <ChevronDown size={16} className="text-[var(--color-ink-muted)]" aria-hidden />
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={springSmooth}
            className="overflow-hidden"
          >
            <p className="pb-4 pl-[52px] text-xs leading-relaxed text-[var(--color-ink-soft)]">{assumption.source}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
