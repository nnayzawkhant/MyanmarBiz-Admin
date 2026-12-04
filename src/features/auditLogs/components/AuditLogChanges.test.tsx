// @vitest-environment jsdom
import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { AuditLogChanges } from './AuditLogChanges'
import type { AuditLog } from '../auditLogTypes'

afterEach(cleanup)

const log: AuditLog = {
  id: 1,
  user: null,
  shop: null,
  action: 'shop.updated',
  module: 'shops',
  entity_type: 'Shop',
  entity_id: 7,
  old_values: { name: '<img src=x onerror=alert(1)>', password: 'should-not-show' },
  new_values: { name: 'Updated shop', password: 'should-not-show-either' },
  ip_address: null,
  user_agent: null,
  timestamp: '2026-11-09T03:00:00Z',
}

describe('AuditLogChanges', () => {
  it('renders values as text, masks sensitive keys, and does not interpret HTML', () => {
    const { container } = render(<AuditLogChanges log={log} />)

    expect(screen.getByText('<img src=x onerror=alert(1)>')).toBeTruthy()
    expect(container.querySelector('img')).toBeNull()
    expect(screen.getAllByText('[REDACTED]')).toHaveLength(2)
    expect(screen.queryByText('should-not-show')).toBeNull()
  })

  it('shows an explicit empty state when changes were not recorded', () => {
    render(<AuditLogChanges log={{ ...log, old_values: null, new_values: null }} />)
    expect(screen.getByText('No change details available.')).toBeTruthy()
  })
})
