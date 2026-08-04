import { motion } from 'motion/react'
import { CircleAlert } from 'lucide-react'
import { ClayCard } from '../primitives/ClayCard'
import { SensitivityTable } from '../charts/SensitivityTable'
import { staggerContainer, staggerItem } from '../../design/tokens'
import { fastTrackPlanTitle, fastTrackPlanSteps, fastTrackPlanSummary } from '../../data/fastTrackPlan'

export function FastTrackPlanView() {
  return (
    <motion.div initial="hidden" animate="visible" variants={staggerContainer} className="mb-8 flex flex-col gap-4">
      <motion.h3 variants={staggerItem} className="text-lg font-semibold text-[var(--color-ink)]">
        {fastTrackPlanTitle}
      </motion.h3>

      {fastTrackPlanSteps.map((step) => (
        <motion.div key={step.step} variants={staggerItem}>
          <ClayCard padding="lg">
            <div className="flex gap-4">
              <span
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-clay-pill text-sm font-semibold"
                style={{ background: 'var(--color-wash-rose)', color: 'var(--color-wash-rose-ink)' }}
              >
                {step.step}
              </span>
              <div className="flex-1">
                <h4 className="text-base font-semibold text-[var(--color-ink)]">{step.title}</h4>

                <p className="mt-2 text-sm text-[var(--color-ink-soft)]">
                  <span className="font-medium text-[var(--color-ink)]">NovaCorp action: </span>
                  {step.novaCorpAction}
                </p>
                {step.actionList && (
                  <ul className="mt-1.5 ml-4 list-disc text-sm text-[var(--color-ink-soft)]">
                    {step.actionList.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}

                <p className="mt-3 text-sm text-[var(--color-ink-soft)]">
                  <span
                    className="mr-1.5 inline-block rounded-clay-pill px-2 py-0.5 text-xs font-medium"
                    style={{ background: 'var(--color-wash-sky)', color: 'var(--color-wash-sky-ink)' }}
                  >
                    Inspired by {step.inspiredByLabel}
                  </span>
                  {step.inspiredByText}
                </p>

                <p className="mt-3 text-sm text-[var(--color-ink-soft)]">
                  <span className="font-medium text-[var(--color-ink)]">{step.whyLabel}: </span>
                  {step.whyText}
                </p>

                {step.caveat && (
                  <div className="mt-3 flex gap-2 rounded-clay-sm px-3 py-2" style={{ background: 'var(--color-wash-amber)' }}>
                    <CircleAlert
                      size={14}
                      className="mt-0.5 shrink-0"
                      style={{ color: 'var(--color-wash-amber-ink)' }}
                      aria-hidden
                    />
                    <p className="text-xs" style={{ color: 'var(--color-wash-amber-ink)' }}>
                      {step.caveat}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </ClayCard>
        </motion.div>
      ))}

      <motion.div variants={staggerItem}>
        <ClayCard padding="lg">
          <h4 className="mb-4 text-sm font-semibold text-[var(--color-ink)]">Summary</h4>
          <SensitivityTable
            rows={fastTrackPlanSummary}
            isBaseRow={() => false}
            columns={[
              { header: 'Strategy stage', accessor: (r) => r.stage },
              { header: 'Case-study link', accessor: (r) => r.caseStudyLink },
            ]}
          />
        </ClayCard>
      </motion.div>
    </motion.div>
  )
}
