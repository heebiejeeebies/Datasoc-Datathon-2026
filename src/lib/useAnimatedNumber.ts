import { useEffect, useRef } from 'react'
import { animate } from 'motion/react'
import { springSmooth } from '../design/tokens'

/**
 * Tweens a numeric value with spring physics and writes the formatted string
 * straight to the element via ref — avoids a React re-render per animation
 * frame for values that update on every slider tick.
 */
export function useAnimatedNumber(value: number, format: (v: number) => string) {
  const ref = useRef<HTMLSpanElement>(null)
  const prevValue = useRef(value)

  useEffect(() => {
    const node = ref.current
    if (!node) return

    const from = prevValue.current
    const to = value
    prevValue.current = value

    const controls = animate(from, to, {
      ...springSmooth,
      onUpdate: (latest) => {
        node.textContent = format(latest)
      },
    })

    return () => controls.stop()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value])

  return ref
}
