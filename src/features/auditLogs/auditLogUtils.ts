import { sensitiveAuditKeyPattern } from './auditLogConstants'

const maxDepth = 5
const maxArrayItems = 50
const maxStringLength = 4000

export function humanizeAuditValue(value: string | null | undefined): string {
  if (!value) return '—'
  return value
    .replaceAll('.', ' ')
    .replaceAll('_', ' ')
    .replaceAll('-', ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/\b\w/g, (letter) => letter.toUpperCase())
}

function sanitizeValue(value: unknown, depth: number): unknown {
  if (depth > maxDepth) return '[Nested value omitted]'
  if (typeof value === 'string') return value.length > maxStringLength ? `${value.slice(0, maxStringLength)}…` : value
  if (Array.isArray(value)) {
    const items = value.slice(0, maxArrayItems).map((item) => sanitizeValue(item, depth + 1))
    if (value.length > maxArrayItems) items.push(`[${value.length - maxArrayItems} more items omitted]`)
    return items
  }
  if (typeof value === 'object' && value !== null) {
    return Object.fromEntries(
      Object.entries(value).slice(0, maxArrayItems).map(([key, nestedValue]) => [
        key,
        sensitiveAuditKeyPattern.test(key) ? '[REDACTED]' : sanitizeValue(nestedValue, depth + 1),
      ]),
    )
  }
  return value
}

export function sanitizeAuditValues(values: Record<string, unknown> | null): Record<string, unknown> | null {
  if (values === null) return null
  return Object.fromEntries(
    Object.entries(values).slice(0, maxArrayItems).map(([key, value]) => [
      key,
      sensitiveAuditKeyPattern.test(key) ? '[REDACTED]' : sanitizeValue(value, 0),
    ]),
  )
}

export function formatAuditValue(value: unknown): string {
  if (value === null || value === undefined) return '—'
  if (typeof value === 'string') return value || '—'
  if (typeof value === 'number' || typeof value === 'boolean') return String(value)
  if (Array.isArray(value)) {
    return value.length
      ? value.map((item, index) => `${index + 1}. ${formatAuditValue(item)}`).join('\n')
      : 'None'
  }
  if (typeof value === 'object') {
    const entries = Object.entries(value)
    return entries.length
      ? entries.map(([key, nestedValue]) => `${humanizeAuditValue(key)}: ${formatAuditValue(nestedValue)}`).join('\n')
      : 'None'
  }
  return String(value)
}

export function isValidAuditDateRange(from: string, to: string): boolean {
  const datePattern = /^\d{4}-\d{2}-\d{2}$/
  if ((from && !datePattern.test(from)) || (to && !datePattern.test(to))) return false
  const validDate = (value: string) => {
    if (!value) return true
    const [yearText, monthText, dayText] = value.split('-')
    const year = Number(yearText)
    const month = Number(monthText)
    const day = Number(dayText)
    if (!year || month < 1 || month > 12 || day < 1) return false
    const leapYear = year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0)
    const daysInMonth = [31, leapYear ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31]
    return day <= (daysInMonth[month - 1] ?? 0)
  }
  return validDate(from) && validDate(to) && (!from || !to || from <= to)
}
