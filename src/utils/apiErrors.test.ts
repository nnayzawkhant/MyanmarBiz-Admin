import { describe, expect, it } from 'vitest'
import { getAuthenticationErrorMessage } from './apiErrors'

describe('API configuration errors', () => {
  it('tells an administrator when the API base URL is missing', () => {
    expect(getAuthenticationErrorMessage({
      status: 'CUSTOM_ERROR',
      error: 'VITE_API_BASE_URL is not configured.',
    })).toBe('The Admin API URL is not configured. Contact your administrator.')
  })
})
