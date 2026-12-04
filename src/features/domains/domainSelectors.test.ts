import { describe, expect, it } from 'vitest'
import {
  canActivateDomain,
  canApproveDomain,
  canRejectDomain,
  canSuspendDomain,
} from './domainSelectors'

describe('domain lifecycle action availability', () => {
  it('offers approval only after backend verification', () => {
    expect(canApproveDomain({ status: 'verified' })).toBe(true)
    expect(canApproveDomain({ status: 'pending' })).toBe(false)
  })

  it('only activates suspended domains and suspends active domains', () => {
    expect(canActivateDomain({ status: 'suspended' })).toBe(true)
    expect(canActivateDomain({ status: 'verified' })).toBe(false)
    expect(canSuspendDomain({ status: 'active' })).toBe(true)
    expect(canSuspendDomain({ status: 'verified' })).toBe(false)
  })

  it('does not offer rejection for active or already rejected domains', () => {
    expect(canRejectDomain({ status: 'pending' })).toBe(true)
    expect(canRejectDomain({ status: 'active' })).toBe(false)
    expect(canRejectDomain({ status: 'rejected' })).toBe(false)
  })
})
