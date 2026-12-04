import { describe, expect, it } from 'vitest'
import { shouldClearAuthenticationOnUnauthorized } from './baseApi'

describe('unauthorized response handling', () => {
  it('clears only the session used by the failed request', () => {
    expect(shouldClearAuthenticationOnUnauthorized('/platform/subscription-payments', 'old-token', 'new-token')).toBe(false)
    expect(shouldClearAuthenticationOnUnauthorized('/platform/subscription-payments', 'current-token', 'current-token')).toBe(true)
    expect(shouldClearAuthenticationOnUnauthorized('/auth/login', 'current-token', 'current-token')).toBe(false)
    expect(shouldClearAuthenticationOnUnauthorized('/platform/subscription-payments', null, null)).toBe(false)
  })
})
