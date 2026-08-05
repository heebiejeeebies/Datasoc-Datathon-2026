import { useMemo, useState } from 'react'
import { motion } from 'motion/react'
import { SectionContainer } from '../layout/SectionContainer'
import { SectionHeading } from '../layout/SectionHeading'
import { ClayCard } from '../primitives/ClayCard'
import { ToggleGroup } from '../primitives/ToggleGroup'
import { LaunchpadPlanView } from './LaunchpadPlanView'
import { staggerContainer, staggerItem } from '../../design/tokens'
import { caseStudies } from '../../data/caseStudies'

type Filter = 'all' | 'launchpad' | 'acquisition'

export function CaseStudiesSection() {
  const [filter, setFilter] = useState<Filter>('all')

  const visible = useMemo(
    () =>
      caseStudies.filter((c) => {
        if (filter === 'all') return true
        return c.supports === filter || c.supports === 'shared'
      }),
    [filter],
  )

  return (
    <SectionContainer id="case-studies" className="mx-auto max-w-6xl px-6 py-16">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <SectionHeading
          eyebrow="Sourcing"
          title="Case studies & benchmarks"
          accent="rose"
          description="Every cost and benefit assumption is cited to a real company case study or industry benchmark — none are invented."
        />
        <motion.div variants={staggerItem}>
          <ToggleGroup<Filter>
            layoutId="case-study-filter"
            value={filter}
            onChange={setFilter}
            options={[
              { value: 'all', label: 'All' },
              { value: 'launchpad', label: 'Launchpad' },
              { value: 'acquisition', label: 'Acquisition' },
            ]}
          />
        </motion.div>
      </div>

      <motion.div
        key={filter}
        initial="hidden"
        animate="visible"
        variants={staggerContainer}
        className="grid gap-4 sm:grid-cols-2"
      >
        {visible.map((c) => (
          <motion.div key={c.company + c.result} variants={staggerItem}>
            <ClayCard padding="md" className="flex h-full flex-col gap-2">
              <div className="flex items-start justify-between gap-2">
                <h3 className="text-sm font-semibold text-[var(--color-ink)]">{c.company}</h3>
                {c.role === 'context' && (
                  <span
                    className="shrink-0 rounded-clay-pill px-2 py-0.5 text-[10px] font-medium"
                    style={{ background: 'var(--color-clay-surface-sunken)', color: 'var(--color-ink-muted)' }}
                  >
                    context only
                  </span>
                )}
              </div>
              <p className="text-xs text-[var(--color-ink-soft)]">{c.whatTheyDid}</p>
              <p className="text-sm font-medium text-[var(--color-ink)]">{c.result}</p>
              <p className="mt-auto pt-2 text-xs text-[var(--color-ink-muted)]">{c.source}</p>
            </ClayCard>
          </motion.div>
        ))}
      </motion.div>

      {filter === 'launchpad' && (
        <div className="mt-8">
          <LaunchpadPlanView />
        </div>
      )}
    </SectionContainer>
  )
}
