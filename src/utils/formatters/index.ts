function currentLocale(): string {
  return typeof document !== 'undefined' && document.documentElement.lang === 'my' ? 'my-MM' : 'en-US'
}

export function formatNumber(value: number | string | null | undefined): string {
  if (value === null || value === undefined || value === '') return '—'
  const parsed = typeof value === 'number' ? value : Number(value)
  return Number.isFinite(parsed) ? new Intl.NumberFormat(currentLocale(), { maximumFractionDigits: 0 }).format(parsed) : '—'
}

export function formatCurrency(value: number | string | null | undefined): string {
  if (value === null || value === undefined || value === '') return '—'
  const raw = String(value).trim().replaceAll(',', '')
  const match = /^(-?)(\d+)(?:\.(\d+))?$/.exec(raw)
  if (!match) return '—'

  const sign = match[1] ?? ''
  const whole = match[2]
  const fraction = match[3] ?? ''
  if (!whole) return '—'
  const groupedWhole = whole.replace(/\B(?=(\d{3})+(?!\d))/g, ',')
  const normalizedFraction = fraction.replace(/0+$/, '')
  const amount = `${sign}${groupedWhole}${normalizedFraction ? `.${normalizedFraction}` : ''}`

  return `${amount} MMK`
}

export function formatPercentage(value: number | null | undefined): string {
  if (value === null || value === undefined || !Number.isFinite(value)) return '—'
  return `${new Intl.NumberFormat(currentLocale(), { maximumFractionDigits: 1 }).format(value)}%`
}

export function formatDate(value: string | null | undefined): string {
  if (!value) return '—'
  const date = new Date(value)
  return Number.isNaN(date.getTime()) ? '—' : new Intl.DateTimeFormat(currentLocale(), { dateStyle: 'medium' }).format(date)
}

export function formatDateTime(value: string | null | undefined): string {
  if (!value) return '—'
  const date = new Date(value)
  return Number.isNaN(date.getTime()) ? '—' : new Intl.DateTimeFormat(currentLocale(), {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(date)
}

export function formatRelativeTime(value: string | null | undefined): string {
  if (!value) return '—'
  const timestamp = new Date(value).getTime()
  if (Number.isNaN(timestamp)) return '—'

  const elapsed = Math.max(0, Date.now() - timestamp)
  const minutes = Math.floor(elapsed / 60_000)
  const hours = Math.floor(elapsed / 3_600_000)
  const days = Math.floor(elapsed / 86_400_000)

  if (currentLocale() === 'my-MM') {
    const relative = new Intl.RelativeTimeFormat('my-MM', { numeric: 'auto' })
    if (minutes < 1) return relative.format(0, 'minute')
    if (minutes < 60) return relative.format(-minutes, 'minute')
    if (hours < 24) return relative.format(-hours, 'hour')
    if (days < 7) return relative.format(-days, 'day')
  } else {
    if (minutes < 1) return 'Just now'
    if (minutes < 60) return `${minutes} minute${minutes === 1 ? '' : 's'} ago`
    if (hours < 24) return `${hours} hour${hours === 1 ? '' : 's'} ago`
    if (days === 1) return 'Yesterday'
    if (days < 7) return `${days} days ago`
  }
  return formatDate(value)
}
