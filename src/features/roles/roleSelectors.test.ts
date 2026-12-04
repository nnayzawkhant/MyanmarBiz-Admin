import { describe, expect, it } from 'vitest'
import { isProtectedRole, isRoleReadOnly, setPermissionGroup, togglePermission } from './roleSelectors'

describe('role protection and permission selection', () => {
  it('mirrors backend-protected role behavior', () => {
    expect(isProtectedRole('platform-owner')).toBe(true)
    expect(isProtectedRole('shop-owner')).toBe(true)
    expect(isProtectedRole('customer')).toBe(true)
    expect(isProtectedRole('support-agent')).toBe(false)
    expect(isRoleReadOnly('platform-owner')).toBe(true)
    expect(isRoleReadOnly('shop-owner')).toBe(false)
  })

  it('toggles a permission without mutating the existing selection', () => {
    const selected = [2, 4]
    expect(togglePermission(selected, 4)).toEqual([2])
    expect(togglePermission(selected, 7)).toEqual([2, 4, 7])
    expect(selected).toEqual([2, 4])
  })

  it('selects and clears group permissions while excluding platform permissions', () => {
    const permissions = [
      { id: 1, slug: 'shop.products.view' },
      { id: 2, slug: 'platform.users.view' },
    ]
    expect(setPermissionGroup([], permissions, true)).toEqual([1])
    expect(setPermissionGroup([1, 2], permissions, false)).toEqual([2])
  })
})
