import type { ReportDateRange, ReportPreset } from './reportTypes'

function localDateString(date: Date): string {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

function atLocalDate(year: number, month: number, day: number): Date {
  return new Date(year, month, day)
}

export function getReportDateRange(preset: Exclude<ReportPreset, 'custom'>, now = new Date()): ReportDateRange {
  const today = atLocalDate(now.getFullYear(), now.getMonth(), now.getDate())
  let start: Date
  let end = today

  switch (preset) {
    case 'today':
      start = today
      break
    case 'yesterday':
      start = atLocalDate(today.getFullYear(), today.getMonth(), today.getDate() - 1)
      end = start
      break
    case 'last_7_days':
      start = atLocalDate(today.getFullYear(), today.getMonth(), today.getDate() - 6)
      break
    case 'last_30_days':
      start = atLocalDate(today.getFullYear(), today.getMonth(), today.getDate() - 29)
      break
    case 'this_month':
      start = atLocalDate(today.getFullYear(), today.getMonth(), 1)
      break
    case 'last_month':
      start = atLocalDate(today.getFullYear(), today.getMonth() - 1, 1)
      end = atLocalDate(today.getFullYear(), today.getMonth(), 0)
      break
    case 'this_year':
      start = atLocalDate(today.getFullYear(), 0, 1)
      break
  }

  return { from: localDateString(start), to: localDateString(end) }
}

export function isValidDateRange(range: ReportDateRange): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(range.from) || !/^\d{4}-\d{2}-\d{2}$/.test(range.to)) return false
  const from = new Date(`${range.from}T00:00:00`)
  const to = new Date(`${range.to}T00:00:00`)
  return !Number.isNaN(from.getTime())
    && !Number.isNaN(to.getTime())
    && localDateString(from) === range.from
    && localDateString(to) === range.to
    && range.to >= range.from
}

export function getReportPreset(range: ReportDateRange, now = new Date()): ReportPreset {
  const presets: Exclude<ReportPreset, 'custom'>[] = [
    'today',
    'yesterday',
    'last_7_days',
    'last_30_days',
    'this_month',
    'last_month',
    'this_year',
  ]
  return presets.find((preset) => {
    const dates = getReportDateRange(preset, now)
    return dates.from === range.from && dates.to === range.to
  }) ?? 'custom'
}

export function formatReportNumber(value: number | null | undefined): string {
  return value === null || value === undefined || !Number.isFinite(value)
    ? '—'
    : new Intl.NumberFormat().format(value)
}
