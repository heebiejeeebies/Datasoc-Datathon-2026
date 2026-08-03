import { motion } from 'motion/react'
import { SectionContainer } from '../layout/SectionContainer'
import { SectionHeading } from '../layout/SectionHeading'
import { ClayCard } from '../primitives/ClayCard'
import { ChartTableToggle } from '../primitives/ChartTableToggle'
import { ProxyFlagBadge } from '../primitives/ProxyFlagBadge'
import { DepartmentCostChart } from '../charts/DepartmentCostChart'
import { DepartmentCostTable } from '../charts/DepartmentCostTable'
import { staggerItem } from '../../design/tokens'

export function DepartmentSection() {
  return (
    <SectionContainer id="departments" className="mx-auto max-w-6xl px-6 py-16">
      <SectionHeading
        eyebrow="Attrition cost baseline"
        title="Attrition cost by department"
        accent="sage"
        description="Reconciles to the model's $160.4M total annual attrition cost — well above the case brief's $42M conservative baseline, at the default 1.00x replacement-cost multiplier."
      />
      <motion.div variants={staggerItem}>
        <ClayCard padding="lg">
          <ChartTableToggle chart={<DepartmentCostChart />} table={<DepartmentCostTable />} />
          <div className="mt-6 border-t border-[var(--color-clay-line)] pt-4">
            <ProxyFlagBadge label="Department salaries are a company-average proxy — not disclosed per-department" />
          </div>
        </ClayCard>
      </motion.div>
    </SectionContainer>
  )
}
