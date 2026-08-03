import { motion } from 'motion/react'
import type { ReactNode } from 'react'
import clsx from 'clsx'
import { springSnappy } from '../../design/tokens'

type ClayCardProps = {
  children: ReactNode
  className?: string
  interactive?: boolean
  padding?: 'sm' | 'md' | 'lg'
}

const paddingMap = {
  sm: 'p-4',
  md: 'p-6',
  lg: 'p-8',
}

export function ClayCard({ children, className, interactive = false, padding = 'md' }: ClayCardProps) {
  return (
    <motion.div
      className={clsx(
        'clay-raised min-w-0 rounded-clay',
        paddingMap[padding],
        interactive && 'cursor-pointer',
        className,
      )}
      whileHover={interactive ? { scale: 1.02 } : undefined}
      whileTap={interactive ? { scale: 0.98 } : undefined}
      transition={springSnappy}
    >
      {children}
    </motion.div>
  )
}
