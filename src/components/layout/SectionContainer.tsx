import type { ReactNode } from 'react'
import { motion } from 'motion/react'
import { staggerContainer } from '../../design/tokens'

type SectionContainerProps = {
  id: string
  children: ReactNode
  className?: string
}

export function SectionContainer({ id, children, className }: SectionContainerProps) {
  return (
    <motion.section
      id={id}
      className={className}
      style={{ scrollMarginTop: '96px' }}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-10% 0px -10% 0px' }}
      variants={staggerContainer}
    >
      {children}
    </motion.section>
  )
}
