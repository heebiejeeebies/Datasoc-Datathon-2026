import type { ReactNode } from 'react'
import { motion } from 'motion/react'
import { staggerItem } from '../../design/tokens'

type SectionHeadingProps = {
  eyebrow?: string
  title: string
  description?: ReactNode
  accent?: 'lavender' | 'peach' | 'sky' | 'sage' | 'rose' | 'amber'
}

export function SectionHeading({ eyebrow, title, description, accent = 'sky' }: SectionHeadingProps) {
  return (
    <motion.div variants={staggerItem} className="mb-8 max-w-2xl">
      {eyebrow && (
        <span
          className="mb-3 inline-block rounded-clay-pill px-3 py-1 text-xs font-semibold tracking-wide uppercase"
          style={{
            background: `var(--color-wash-${accent})`,
            color: `var(--color-wash-${accent}-ink)`,
          }}
        >
          {eyebrow}
        </span>
      )}
      <h2 className="text-2xl font-semibold tracking-tight text-[var(--color-ink)] sm:text-3xl">{title}</h2>
      {description && <p className="mt-2 text-[var(--color-ink-soft)]">{description}</p>}
    </motion.div>
  )
}
