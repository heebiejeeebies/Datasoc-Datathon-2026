const currencyFull = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0,
})

const currencyCompact = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  notation: 'compact',
  maximumFractionDigits: 1,
})

const percent1 = new Intl.NumberFormat('en-US', {
  style: 'percent',
  minimumFractionDigits: 1,
  maximumFractionDigits: 1,
})

const numberFmt = new Intl.NumberFormat('en-US')

export function formatCurrency(value: number): string {
  return currencyFull.format(value)
}

export function formatCurrencyCompact(value: number): string {
  return currencyCompact.format(value)
}

export function formatCurrencySigned(value: number): string {
  const abs = formatCurrency(Math.abs(value))
  return value < 0 ? `-${abs}` : abs
}

export function formatPercent(value: number): string {
  return percent1.format(value)
}

export function formatNumber(value: number): string {
  return numberFmt.format(Math.round(value))
}

export function formatMultiplier(value: number): string {
  return `${value.toFixed(2)}x`
}

export function formatYears(value: number): string {
  return `${value.toFixed(2)} yrs`
}
