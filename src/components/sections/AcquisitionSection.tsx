import { useState } from 'react'
import { motion } from 'motion/react'
import { CircleAlert } from 'lucide-react'
import { SectionContainer } from '../layout/SectionContainer'
import { SectionHeading } from '../layout/SectionHeading'
import { ClayCard } from '../primitives/ClayCard'
import { AnimatedNumber } from '../primitives/AnimatedNumber'
import { StatusStat } from '../primitives/StatusStat'
import { ToggleGroup } from '../primitives/ToggleGroup'
import { LeverSlider } from '../controls/LeverSlider'
import { EntityComparisonChart } from '../charts/EntityComparisonChart'
import { SensitivityTable } from '../charts/SensitivityTable'
import { staggerItem } from '../../design/tokens'
import { acquisitionCalc } from '../../lib/calculations'
import { acquisitionBaseCostPerHead, acquisitionSensitivity, entityBHistoricalContext } from '../../data/acquisition'
import { formatCurrencyCompact, formatCurrency, formatPercent } from '../../lib/format'

type Scenario = 'target' | 'conservative'

export function AcquisitionSection() {
  const [costPerHead, setCostPerHead] = useState<number>(acquisitionBaseCostPerHead)
  const [scenario, setScenario] = useState<Scenario>('target')

  const result = acquisitionCalc(costPerHead)
  const netBenefit = scenario === 'target' ? result.netBenefitTarget : result.netBenefitConservative
  const roi = scenario === 'target' ? result.roiTarget : result.roiConservative
  const paybackMonths = scenario === 'target' ? result.paybackMonthsTarget : result.paybackMonthsConservative

  return (
    <SectionContainer id="acquisition" className="mx-auto max-w-6xl px-6 py-16">
      <SectionHeading
        eyebrow="Programme 3"
        title="Acquisition Integration ROI"
        accent="sky"
        description="A structured onboarding + buddy programme for Entity_C's active workforce, benchmarked against NovaCorp's own Entity_A and Entity_B outcomes — the strongest-evidenced case in this model."
      />

      <motion.div variants={staggerItem} className="mb-6">
        <ClayCard padding="lg">
          <h3 className="mb-4 text-sm font-semibold text-[var(--color-ink)]">
            Year-1 attrition rate: NovaCorp's own realised outcomes
          </h3>
          <EntityComparisonChart />
          <p className="mt-3 text-xs text-[var(--color-ink-muted)]">
            Entity_C (920 active headcount, acquired ~Apr-Jun 2025) is the intervention target population — its
            first-year outcome isn't realised yet. Both Entity_A and Entity_B rates above already outperform the
            33%-47% industry-wide acquired-employee turnover norm (EY; Wharton/UPenn).
          </p>
        </ClayCard>
      </motion.div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]">
        <motion.div variants={staggerItem}>
          <ClayCard padding="lg" className="flex h-full flex-col gap-7">
            <div>
              <p className="mb-2 text-sm font-medium text-[var(--color-ink)]">Scenario</p>
              <ToggleGroup<Scenario>
                layoutId="acquisition-scenario"
                value={scenario}
                onChange={setScenario}
                options={[
                  { value: 'target', label: 'Target (Entity_A rate)' },
                  { value: 'conservative', label: 'Conservative (halfway)' },
                ]}
              />
            </div>

            <LeverSlider
              label="Onboarding / integration cost per employee"
              value={costPerHead}
              min={600}
              max={3000}
              step={10}
              formatValue={(v) => formatCurrency(v)}
              onChange={setCostPerHead}
              description="Average cost to onboard a new hire (Yomly/HiBob benchmark: $600-$3,000+)."
            />

            <div className="mt-1 grid grid-cols-2 gap-4 border-t border-[var(--color-clay-line)] pt-6">
              <Stat label="Total Year-1 cost" value={result.totalYear1Cost} format={formatCurrencyCompact} />
              <Stat label="Payback period" value={paybackMonths} format={(v) => `${v.toFixed(1)} mo`} />
            </div>

            <StatusStat label={`Net benefit (${scenario} case)`} value={netBenefit} format={formatCurrencyCompact} />
            <StatusStat label={`ROI (${scenario} case)`} value={roi} format={formatPercent} />
          </ClayCard>
        </motion.div>

        <motion.div variants={staggerItem}>
          <ClayCard padding="lg" className="h-full">
            <h3 className="mb-4 text-sm font-semibold text-[var(--color-ink)]">
              Sensitivity: Year-1 net benefit by onboarding cost/head
            </h3>
            <SensitivityTable
              rows={acquisitionSensitivity}
              isBaseRow={(r) => r.costPerHead === acquisitionBaseCostPerHead}
              isActiveRow={(r) => Math.abs(r.costPerHead - costPerHead) < 200}
              columns={[
                { header: 'Cost / head', accessor: (r) => formatCurrency(r.costPerHead) },
                { header: 'Conservative', accessor: (r) => formatCurrencyCompact(r.netBenefitConservative), align: 'right' },
                { header: 'Target', accessor: (r) => formatCurrencyCompact(r.netBenefitTarget), align: 'right' },
              ]}
            />

            <div className="mt-8 flex gap-3 rounded-clay-sm border border-[var(--color-clay-line)] p-4">
              <CircleAlert size={18} className="mt-0.5 shrink-0 text-[var(--color-ink-muted)]" aria-hidden />
              <p className="text-xs text-[var(--color-ink-muted)]">
                <span className="font-semibold text-[var(--color-ink-soft)]">Historical context, not part of this business case:</span>{' '}
                Entity_B's damage is already realised — {entityBHistoricalContext.realisedLeavers} of{' '}
                {entityBHistoricalContext.totalHeadcount} employees left within 12 months, an estimated{' '}
                {formatCurrency(entityBHistoricalContext.estimatedCostAlreadyIncurred)} already incurred (sunk, not
                recoverable). Shown only as evidence of urgency for the Entity_C case above.
              </p>
            </div>
          </ClayCard>
        </motion.div>
      </div>
    </SectionContainer>
  )
}

function Stat({ label, value, format }: { label: string; value: number; format: (v: number) => string }) {
  return (
    <div>
      <p className="text-xs text-[var(--color-ink-muted)]">{label}</p>
      <AnimatedNumber value={value} format={format} className="block text-xl font-semibold text-[var(--color-ink)]" />
    </div>
  )
}
