const usd = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 })
const num = new Intl.NumberFormat('en-US')

export const formatPrice = (n: number) => usd.format(n)
export const formatNumber = (n: number) => num.format(n)

export function formatPriceShort(n: number): string {
  if (n >= 1_000_000) return `$${(n / 1_000_000).toFixed(n % 1_000_000 === 0 ? 0 : 2).replace(/0$/, '')}M`
  return `$${Math.round(n / 1000)}K`
}

export const pad2 = (n: number) => String(n).padStart(2, '0')
