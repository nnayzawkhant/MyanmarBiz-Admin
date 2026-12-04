import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { clearAccessToken, setAccessToken } from './tokenVault'

const storage = new Map<string, string>()

beforeEach(() => {
  vi.stubGlobal('localStorage', {
    getItem: (key: string) => storage.get(key) ?? null,
    setItem: (key: string, value: string) => storage.set(key, value),
    removeItem: (key: string) => storage.delete(key),
  })
})

afterEach(() => {
  clearAccessToken()
  storage.clear()
  vi.unstubAllGlobals()
})

describe('admin token vault', () => {
  it('restores the access token from local storage after a page reload', async () => {
    setAccessToken('admin-token')

    vi.resetModules()
    const reloadedTokenVault = await import('./tokenVault')

    expect(reloadedTokenVault.getAccessToken()).toBe('admin-token')
  })
})
