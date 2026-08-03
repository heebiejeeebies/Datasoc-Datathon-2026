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
import { fastTrackCalc } from '../../lib/calculations'
import { fastTrackBenefit, fastTrackBaseReductionPct, fastTrackSensitivity } from '../../data/fastTrack'
import { companyKpis } from '../../data/kpis'
import { formatCurrencyCompact, formatPercent, formatYears } from '../../lib/format'

type Baseline = 'model' | 'case-brief'

export function FastTrackSection() {
  const [reductionPct, setReductionPct] = useState<number>(fastTrackBaseReductionPct)
  const [baseline, setBaseline] = useState<Baseline>('model')

  const baselineCost = baseline === 'model' ? fastTrackBenefit.totalCompanyAttritionCost : companyKpis.caseBriefStatedCost
  const result = fastTrackCalc(reductionPct, baselineCost)

  const cashFlowData = result.cumulativeCashFlow.map((v, i) => ({ year: i + 1, cumulativeCashFlow: v }))

  return (
    <SectionContainer id="fast-track" className="mx-auto max-w-6xl px-6 py-16">
      <SectionHeading
        eyebrow="Programme 2"
        title="Fast-Track Promotion Redesign"
        accent="peach"
        description="A 3-stage, 3-month review cycle replacing tenure-based promotion. Costs and benefit assumptions are cited on the Case Studies tab."
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]">
        <motion.div variants={staggerItem}>
          <ClayCard padding="lg" className="flex h-full flex-col gap-7">
            <div>
              <p className="mb-2 text-sm font-medium text-[var(--color-ink)]">Attrition cost baseline</p>
              <ToggleGroup<Baseline>
                layoutId="fast-track-baseline"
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
              min={0.05}
              max={0.3}
              step={0.005}
              formatValue={formatPercent}
              onChange={setReductionPct}
              description="Share of Adobe's observed 30% voluntary-attrition reduction after a comparable performance-management redesign."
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
              chart={<CashFlowChart data={cashFlowData} />}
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
              Sensitivity: attribution scenarios (% of Adobe's 30% observed reduction)
            </h3>
            <SensitivityTable
              rows={fastTrackSensitivity}
              isBaseRow={(r) => r.reductionPct === fastTrackBaseReductionPct}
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
