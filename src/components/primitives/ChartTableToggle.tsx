import { useId, useState, type ReactNode } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ToggleGroup } from './ToggleGroup'
import { springSmooth } from '../../design/tokens'

type ChartTableToggleProps = {
  chart: ReactNode
  table: ReactNode
}

export function ChartTableToggle({ chart, table }: ChartTableToggleProps) {
  const [view, setView] = useState<'chart' | 'table'>('chart')
  const layoutId = useId()

  return (
    <div>
      <div className="mb-4 flex justify-end">
        <ToggleGroup
          layoutId={layoutId}
          value={view}
          onChange={setView}
          options={[
            { value: 'chart', label: 'Chart' },
            { value: 'table', label: 'Table' },
          ]}
        />
      </div>
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={view}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={springSmooth}
        >
          {view === 'chart' ? chart : table}
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
