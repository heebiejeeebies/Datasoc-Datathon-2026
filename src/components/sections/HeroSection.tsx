import { motion } from 'motion/react'
import { SectionContainer } from '../layout/SectionContainer'
import { KpiStatTile } from '../kpi/KpiStatTile'
import { staggerItem } from '../../design/tokens'
import { companyKpis } from '../../data/kpis'
import { formatPercent, formatCurrencyCompact, formatNumber } from '../../lib/format'

export function HeroSection() {
  return (
    <SectionContainer id="hero" className="mx-auto max-w-6xl px-6 pt-16 pb-4">
      <motion.p
        variants={staggerItem}
        className="mb-3 text-sm font-semibold tracking-wide text-[var(--color-ink-muted)] uppercase"
      >
        NovaCorp People Analytics
      </motion.p>
      <motion.h1
        variants={staggerItem}
        className="mb-4 max-w-3xl text-4xl font-semibold tracking-tight text-[var(--color-ink)] sm:text-5xl"
      >
        Attrition Cost Baseline &amp; Intervention ROI
      </motion.h1>
      <motion.p variants={staggerItem} className="mb-10 max-w-2xl text-lg text-[var(--color-ink-soft)]">
        Quantifying the cost of voluntary attrition by department, reconciled against the case brief's $42M/year
        figure, and modelling the ROI of three intervention programmes.
      </motion.p>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
        <KpiStatTile
          label="Current voluntary attrition"
          value={companyKpis.currentVoluntaryAttrition}
          format={formatPercent}
          delta={{ label: `Target ${formatPercent(companyKpis.fy26TargetAttrition)}`, isGood: true, icon: false }}
          size="hero"
        />
        <KpiStatTile
          label="Total annual attrition cost"
          value={companyKpis.totalAnnualAttritionCostModel}
          format={formatCurrencyCompact}
          delta={{ label: `Case brief: ${formatCurrencyCompact(companyKpis.caseBriefStatedCost)}`, isGood: true, icon: false }}
          size="hero"
        />
        <KpiStatTile
          label="Total active headcount"
          value={companyKpis.totalActiveHeadcount}
          format={formatNumber}
          size="hero"
        />
        <KpiStatTile
          label="Avg. base salary"
          value={companyKpis.avgBaseSalaryProxy}
          format={formatCurrencyCompact}
          proxyFlag
          size="hero"
        />
        <KpiStatTile
          label="Replacement cost multiplier"
          value={companyKpis.replacementCostMultiplierDefault}
          format={(v) => `${v.toFixed(2)}x`}
          size="hero"
        />
      </div>

      <motion.p variants={staggerItem} className="mt-6 max-w-2xl text-xs text-[var(--color-ink-muted)]">
        All headcount, salary, attrition-rate and P&amp;L figures are taken from the NovaCorp FY2025 Annual Report.
        Department- and cohort-level average salaries are not disclosed, so the company-wide average base salary is
        used as a proxy — flagged throughout.
      </motion.p>
    </SectionContainer>
  )
}
