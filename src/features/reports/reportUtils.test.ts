import { describe, expect, it } from 'vitest'
import { getReportDateRange, getReportPreset, isValidDateRange } from './reportUtils'

describe('platform report date filters', () => {
  const now = new Date(2026, 10, 9, 15, 30)

  it('creates local date-only ranges for supported presets', () => {
    expect(getReportDateRange('today', now)).toEqual({ from: '2026-11-09', to: '2026-11-09' })
    expect(getReportDateRange('yesterday', now)).toEqual({ from: '2026-11-08', to: '2026-11-08' })
    expect(getReportDateRange('last_7_days', now)).toEqual({ from: '2026-11-03', to: '2026-11-09' })
    expect(getReportDateRange('this_month', now)).toEqual({ from: '2026-11-01', to: '2026-11-09' })
    expect(getReportDateRange('last_month', now)).toEqual({ from: '2026-10-01', to: '2026-10-31' })
    expect(getReportDateRange('this_year', now)).toEqual({ from: '2026-01-01', to: '2026-11-09' })
  })

  it('validates date-only values and chronological order without UTC conversion', () => {
    expect(isValidDateRange({ from: '2026-02-01', to: '2026-02-28' })).toBe(true)
    expect(isValidDateRange({ from: '2026-02-29', to: '2026-03-01' })).toBe(false)
    expect(isValidDateRange({ from: '2026-03-02', to: '2026-03-01' })).toBe(false)
    expect(isValidDateRange({ from: '2026-3-01', to: '2026-03-01' })).toBe(false)
  })

  it('detects preset ranges and treats other valid ranges as custom', () => {
    expect(getReportPreset({ from: '2026-11-09', to: '2026-11-09' }, now)).toBe('today')
    expect(getReportPreset({ from: '2026-11-02', to: '2026-11-08' }, now)).toBe('custom')
  })
})
