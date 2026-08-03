export function nearestIndex(values: readonly number[], target: number): number {
  let bestIdx = 0
  let bestDist = Infinity
  values.forEach((v, i) => {
    const dist = Math.abs(v - target)
    if (dist < bestDist) {
      bestDist = dist
      bestIdx = i
    }
  })
  return bestIdx
}
