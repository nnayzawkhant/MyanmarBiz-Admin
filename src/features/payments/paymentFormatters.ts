export function formatPaymentAmount(amount: string, currency: string): string {
  const match = /^(-?)(\d+)(?:\.(\d+))?$/.exec(amount.trim())
  if (!match) return '—'
  const sign = match[1] ?? ''
  const whole = match[2]
  if (!whole) return '—'
  const fraction = match[3]
  const groupedWhole = whole.replace(/\B(?=(\d{3})+(?!\d))/g, ',')
  const formatted = `${sign}${groupedWhole}${fraction ? `.${fraction}` : ''}`
  return currency ? `${formatted} ${currency}` : formatted
}
