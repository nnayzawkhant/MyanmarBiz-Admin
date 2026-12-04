import { describe, expect, it } from 'vitest'
import { formatAuditValue, humanizeAuditValue, isValidAuditDateRange, sanitizeAuditValues } from './auditLogUtils'

describe('audit log formatting and safe value rendering', () => {
  it('humanizes backend values without assuming a fixed action vocabulary', () => {
    expect(humanizeAuditValue('subscription.payment_verified')).toBe('Subscription Payment Verified')
    expect(humanizeAuditValue('custom-action')).toBe('Custom Action')
  })

  it('masks sensitive fields at all object depths and formats structured values for people', () => {
    const values = sanitizeAuditValues({
      status: 'active',
      password_hash: 'secret-hash',
      config: {
        access_token: 'private-token',
        label: '<img src=x onerror=alert(1)>',
      },
      items: [{ api_key: 'private-key', count: 2 }],
    })

    expect(values).toEqual({
      status: 'active',
      password_hash: '[REDACTED]',
      config: {
        access_token: '[REDACTED]',
        label: '<img src=x onerror=alert(1)>',
      },
      items: [{ api_key: '[REDACTED]', count: 2 }],
    })
    expect(formatAuditValue(values?.config)).toContain('Label: <img')
    expect(formatAuditValue(values?.config)).toContain('Access Token: [REDACTED]')
    expect(formatAuditValue(values?.items)).toBe('1. Api Key: [REDACTED]\nCount: 2')
    expect(formatAuditValue(values?.config)).not.toContain('{')
    expect(formatAuditValue(null)).toBe('—')
  })

  it('validates date-only dates without changing their timezone interpretation', () => {
    expect(isValidAuditDateRange('2026-02-28', '2026-03-01')).toBe(true)
    expect(isValidAuditDateRange('2026-02-29', '2026-03-01')).toBe(false)
    expect(isValidAuditDateRange('2026-03-02', '2026-03-01')).toBe(false)
    expect(isValidAuditDateRange('', '2026-03-01')).toBe(true)
  })
})
