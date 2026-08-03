// Validated against the dataviz skill's validate_palette.js:
//   node scripts/validate_palette.js "<hexes>" --mode light --surface "#faf7f0"
//   -> Lightness band PASS, Chroma floor PASS, CVD separation PASS
//      (worst adjacent ΔE 8.1 deutan / 7.6 tritan), Normal-vision floor PASS
//      (worst adjacent ΔE 17.9). Contrast-vs-surface WARNs on 3 slots — legal
//      only with a relief channel, satisfied here because every chart using
//      this palette ships direct labels + a legend + a table-view fallback.
// Fixed order — never cycled, never reassigned when a filter changes the
// series count.
export const categorical = [
  '#5b8fd8', // 1 — blue (the only slot currently in use — single-series charts)
  '#e0894c', // 2 — orange
  '#4fae8e', // 3 — teal-green
  '#d9a636', // 4 — amber
  '#c96fa0', // 5 — magenta
  '#4d9c5e', // 6 — green
  '#8778d6', // 7 — violet
  '#d96760', // 8 — red (reserve slot)
] as const

// Sequential — one hue (blue), light -> dark, monotone. Used for the PIP
// sensitivity heatmap (magnitude only, not identity).
const sequentialSteps = ['#eaf1fc', '#c7ddf6', '#9dc2ec', '#6fa3dd', '#4a80c9', '#2f5fa8'] as const

export function sequentialScale(value: number, min: number, max: number): string {
  if (max === min) return sequentialSteps[0]
  const t = Math.min(1, Math.max(0, (value - min) / (max - min)))
  const idx = Math.round(t * (sequentialSteps.length - 1))
  return sequentialSteps[idx]
}

// A cell is "dark" for text-contrast purposes once value crosses ~60% of range.
export function sequentialTextIsLight(value: number, min: number, max: number): boolean {
  if (max === min) return false
  const t = (value - min) / (max - min)
  return t > 0.6
}
