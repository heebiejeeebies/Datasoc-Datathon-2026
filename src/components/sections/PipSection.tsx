import { useState } from 'react'
import { motion } from 'motion/react'
import { SectionContainer } from '../layout/SectionContainer'
import { SectionHeading } from '../layout/SectionHeading'
import { ClayCard } from '../primitives/ClayCard'
import { AnimatedNumber } from '../primitives/AnimatedNumber'
import { StatusStat } from '../primitives/StatusStat'
import { LeverSlider } from '../controls/LeverSlider'
import { SensitivityHeatmap } from '../charts/SensitivityHeatmap'
import { AcquisitionSubsection } from './AcquisitionSubsection'
import { staggerItem } from '../../design/tokens'
import { pipCalc } from '../../lib/calculations'
import { nearestIndex } from '../../lib/nearest'
import { pipCoreCase, pipMultiplierCols, pipSensitivityRows, pipBaseCaseCell } from '../../data/pip'
import { formatCurrencyCompact, formatCurrencySigned, formatPercent, formatYears, formatNumber } from '../../lib/format'

export function PipSection() {
  const [reductionPp, setReductionPp] = useState<number>(pipCoreCase.reductionRequiredPp)
  const [multiplier, setMultiplier] = useState<number>(pipCoreCase.replacementCostMultiplier)

  const result = pipCalc(reductionPp, multiplier)

  const rowIdx = nearestIndex(
    pipSensitivityRows.map((r) => r.reductionPp),
    reductionPp,
  )
  const colIdx = nearestIndex(pipMultiplierCols, multiplier)
  const baseRowIdx = pipSensitivityRows.findIndex((r) => r.reductionPp === pipBaseCaseCell.reductionPp)
  const baseColIdx = pipMultiplierCols.findIndex((c) => c === pipBaseCaseCell.multiplier)

  return (
    <SectionContainer id="pip" className="mx-auto max-w-6xl px-6 py-16">
      <SectionHeading
        eyebrow="Programme 1"
        title="People Integration Programme"
        accent="lavender"
        description="Models the return on the $47M PIP against the FY2026 attrition target (<9.5%, vs FY2025 actual 10.4%). Adjust the levers below to test your own scenario."
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]">
        <motion.div variants={staggerItem}>
          <ClayCard padding="lg" className="flex h-full flex-col gap-7">
            <LeverSlider
              label="Attrition-rate reduction required"
              value={reductionPp}
              min={0.002}
              max={0.02}
              step={0.001}
              formatValue={formatPercent}
              onChange={setReductionPp}
              description="Percentage-point reduction from the current 10.4% rate."
            />
            <LeverSlider
              label="Replacement cost multiplier"
              value={multiplier}
              min={0.5}
              max={2.0}
              step={0.05}
              formatValue={(v) => `${v.toFixed(2)}x`}
              onChange={setMultiplier}
              description="Cost of one voluntary exit, as a % of base salary (SHRM/Gallup benchmark: 50%-200%)."
            />

            <div className="mt-1 grid grid-cols-2 gap-4 border-t border-[var(--color-clay-line)] pt-6">
              <Stat label="Departures avoided" value={result.departuresAvoided} format={formatNumber} />
              <Stat label="Annual savings" value={result.annualSavings} format={formatCurrencyCompact} />
              <Stat label="ROI vs $47M cost" value={result.roiVsFullCost} format={formatPercent} />
              <Stat label="Payback period" value={result.paybackYears} format={formatYears} />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <StatusStat
                label="Net annual benefit vs full $47M"
                value={result.netVsFullCost}
                format={formatCurrencySigned}
              />
              <StatusStat
                label="Net annual benefit vs $24M committed"
                value={result.netVsCommittedSpend}
                format={formatCurrencySigned}
              />
            </div>
          </ClayCard>
        </motion.div>

        <motion.div variants={staggerItem}>
          <ClayCard padding="lg" className="h-full">
            <h3 className="mb-1 text-sm font-semibold text-[var(--color-ink)]">
              Sensitivity: annual savings ($M) by reduction × multiplier
            </h3>
            <p className="mb-5 text-xs text-[var(--color-ink-muted)]">
              Workbook's own precomputed scenarios — click any cell to set the levers to that scenario. The live
              lever above uses the same base-case formula (headcount × pp × salary × multiplier) continuously, so it
              may differ slightly from a couple of preset rows due to underlying model rounding.
            </p>
            <SensitivityHeatmap
              rowLabels={pipSensitivityRows.map((r) => formatPercent(r.reductionPp))}
              colLabels={pipMultiplierCols.map((c) => `${c.toFixed(2)}x`)}
              cellValues={pipSensitivityRows.map((r) => r.savingsM)}
              baseCell={{ row: baseRowIdx, col: baseColIdx }}
              activeCell={{ row: rowIdx, col: colIdx }}
              valueFormatter={(v) => `$${v.toFixed(1)}M`}
              rowAxisLabel="Reduction (pp)"
              colAxisLabel="Replacement-cost multiplier"
              onCellSelect={(row, col) => {
                setReductionPp(pipSensitivityRows[row].reductionPp)
                setMultiplier(pipMultiplierCols[col])
              }}
            />
          </ClayCard>
        </motion.div>
      </div>

      <AcquisitionSubsection />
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

