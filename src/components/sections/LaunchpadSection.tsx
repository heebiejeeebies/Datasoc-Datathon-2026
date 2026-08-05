import { useState } from 'react'
import { motion } from 'motion/react'
import { SectionContainer } from '../layout/SectionContainer'
import { SectionHeading } from '../layout/SectionHeading'
import { ClayCard } from '../primitives/ClayCard'
import { AnimatedNumber } from '../primitives/AnimatedNumber'
import { ChartTableToggle } from '../primitives/ChartTableToggle'
import { ToggleGroup } from '../primitives/ToggleGroup'
import { LeverSlider } from '../controls/LeverSlider'
import { CashFlowChart } from '../charts/CashFlowChart'
import { SensitivityTable } from '../charts/SensitivityTable'
import { staggerItem } from '../../design/tokens'
import { launchpadCalc } from '../../lib/calculations'
import { launchpadBenefit, launchpadBaseReductionPct, launchpadSensitivity } from '../../data/launchpad'
import { companyKpis } from '../../data/kpis'
import { formatCurrencyCompact, formatPercent, formatYears } from '../../lib/format'

type Baseline = 'model' | 'case-brief'

const REDUCTION_MIN = 0.05
const REDUCTION_MAX = 0.3

// Fixed y-axis ceiling (headroom above the largest possible 5-year cumulative
// cash flow, at max lever + the larger "model" baseline) so the chart's
// height actually moves as the lever changes, rather than autoscaling to fit
// the line every time and always looking like the same shape.
const CASH_FLOW_DOMAIN_MAX =
  launchpadCalc(REDUCTION_MAX, launchpadBenefit.totalCompanyAttritionCost).cumulativeCashFlow[4] * 1.08

export function LaunchpadSection() {
  const [reductionPct, setReductionPct] = useState<number>(launchpadBaseReductionPct)
  const [baseline, setBaseline] = useState<Baseline>('model')

  const baselineCost =
    baseline === 'model' ? launchpadBenefit.totalCompanyAttritionCost : companyKpis.caseBriefStatedCost
  const result = launchpadCalc(reductionPct, baselineCost)

  const cashFlowData = result.cumulativeCashFlow.map((v, i) => ({ year: i + 1, cumulativeCashFlow: v }))

  return (
    <SectionContainer id="launchpad" className="mx-auto max-w-6xl px-6 py-16">
      <SectionHeading
        eyebrow="Programme 2"
        title="Launchpad"
        accent="peach"
        description="A 3-stage, 3-month review cycle replacing tenure-based promotion. Costs and benefit assumptions are cited on the Case Studies tab."
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]">
        <motion.div variants={staggerItem}>
          <ClayCard padding="lg" className="flex h-full flex-col gap-7">
            <div>
              <p className="mb-2 text-sm font-medium text-[var(--color-ink)]">Attrition cost baseline</p>
              <ToggleGroup<Baseline>
                layoutId="launchpad-baseline"
                value={baseline}
                onChange={setBaseline}
                options={[
                  { value: 'model', label: `Model ($160.4M)` },
                  { value: 'case-brief', label: `Case-brief ($42M)` },
                ]}
              />
            </div>

            <LeverSlider
              label="Attrition reduction attributable to this lever"
              value={reductionPct}
              min={REDUCTION_MIN}
              max={REDUCTION_MAX}
              step={0.005}
              formatValue={formatPercent}
              onChange={setReductionPct}
              description="Share of a comparable case study's observed 30% voluntary-attrition reduction after a similar performance-management redesign."
            />

            <div className="mt-1 grid grid-cols-2 gap-4 border-t border-[var(--color-clay-line)] pt-6">
              <Stat label="Full run-rate annual savings" value={result.fullRunRateSavings} format={formatCurrencyCompact} />
              <Stat label="Year-1 savings realised" value={result.year1Savings} format={formatCurrencyCompact} />
              <Stat label="5-year net benefit" value={result.fiveYearNetBenefit} format={formatCurrencyCompact} />
              <Stat label="Approx. payback" value={result.approxPaybackYears} format={formatYears} />
            </div>

            <div
              className="rounded-clay-sm px-3.5 py-3 text-[var(--color-status-good-ink)]"
              style={{ background: 'var(--color-status-good-bg)' }}
            >
              <p className="text-xs">5-year ROI (net benefit / total 5-yr cost invested)</p>
              <AnimatedNumber value={result.fiveYearRoi} format={formatPercent} className="block text-lg font-semibold" />
            </div>
          </ClayCard>
        </motion.div>

        <motion.div variants={staggerItem}>
          <ClayCard padding="lg" className="h-full">
            <h3 className="mb-4 text-sm font-semibold text-[var(--color-ink)]">5-year cumulative cash flow</h3>
            <ChartTableToggle
              chart={<CashFlowChart data={cashFlowData} domainMax={CASH_FLOW_DOMAIN_MAX} />}
              table={
                <SensitivityTable
                  rows={cashFlowData}
                  isBaseRow={() => false}
                  columns={[
                    { header: 'Year', accessor: (r) => `Year ${r.year}` },
                    {
                      header: 'Cumulative cash flow',
                      accessor: (r) => formatCurrencyCompact(r.cumulativeCashFlow),
                      align: 'right',
                    },
                  ]}
                />
              }
            />

            <h3 className="mt-8 mb-4 text-sm font-semibold text-[var(--color-ink)]">
              Sensitivity: attribution scenarios (% of a comparable case study's 30% observed reduction)
            </h3>
            <SensitivityTable
              rows={launchpadSensitivity}
              isBaseRow={(r) => r.reductionPct === launchpadBaseReductionPct}
              isActiveRow={(r) => Math.abs(r.reductionPct - reductionPct) < 0.0125}
              columns={[
                { header: 'Reduction %', accessor: (r) => formatPercent(r.reductionPct) },
                { header: 'Full run-rate savings', accessor: (r) => formatCurrencyCompact(r.fullRunRateSavings), align: 'right' },
                { header: '5-yr net benefit', accessor: (r) => formatCurrencyCompact(r.fiveYearNetBenefit), align: 'right' },
                { header: 'Payback', accessor: (r) => formatYears(r.approxPaybackYears), align: 'right' },
              ]}
            />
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
