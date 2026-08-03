import { useAnimatedNumber } from '../../lib/useAnimatedNumber'

type AnimatedNumberProps = {
  value: number
  format: (v: number) => string
  className?: string
}

export function AnimatedNumber({ value, format, className }: AnimatedNumberProps) {
  const ref = useAnimatedNumber(value, format)
  return (
    <span ref={ref} className={className} aria-live="polite" aria-atomic="true">
      {format(value)}
    </span>
  )
}
