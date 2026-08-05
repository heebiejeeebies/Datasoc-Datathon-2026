import { TrendingUp, TrendingDown } from 'lucide-react'
import { ClayCard } from '../primitives/ClayCard'
import { AnimatedNumber } from '../primitives/AnimatedNumber'
import { ProxyFlagBadge } from '../primitives/ProxyFlagBadge'
import { staggerItem } from '../../design/tokens'
import { motion } from 'motion/react'

type Delta = { label: string; isGood: boolean; icon?: boolean }

type KpiStatTileProps = {
  label: string
  value: number
  format: (v: number) => string
  delta?: Delta
  proxyFlag?: boolean
  size?: 'hero' | 'default'
}

export function KpiStatTile({ label, value, format, delta, proxyFlag, size = 'default' }: KpiStatTileProps) {
  return (
    <motion.div variants={staggerItem}>
      <ClayCard padding={size === 'hero' ? 'lg' : 'md'} className="h-full">
        <div className="flex items-start justify-between gap-2">
          <p className="text-sm text-[var(--color-ink-muted)]">{label}</p>
          {proxyFlag && <ProxyFlagBadge />}
        </div>
        <AnimatedNumber
          value={value}
          format={format}
          className={size === 'hero' ? 'mt-2 block text-4xl font-semibold tracking-tight' : 'mt-2 block text-2xl font-semibold tracking-tight'}
        />
        {delta && (
          <p
            className="mt-2 flex items-center gap-1 text-xs font-medium"
            style={{ color: delta.isGood ? 'var(--color-status-good-ink)' : 'var(--color-status-bad-ink)' }}
          >
            {delta.icon !== false && (delta.isGood ? <TrendingUp size={14} aria-hidden /> : <TrendingDown size={14} aria-hidden />)}
            {delta.label}
          </p>
        )}
      </ClayCard>
    </motion.div>
  )
}
