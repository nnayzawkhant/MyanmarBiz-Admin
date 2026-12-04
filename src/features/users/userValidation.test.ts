import { describe, expect, it } from 'vitest'
import { assignRoleSchema, roleRequiresShop } from './userValidation'

describe('platform user role assignment validation', () => {
  it('requires a shop for shop-scoped roles', () => {
    expect(roleRequiresShop('shop-owner')).toBe(true)
    expect(roleRequiresShop('shop-manager')).toBe(true)
  })

  it('keeps global platform and customer roles unscoped', () => {
    expect(roleRequiresShop('platform-owner')).toBe(false)
    expect(roleRequiresShop('customer')).toBe(false)
  })

  it('accepts a valid role and optional shop assignment', () => {
    expect(assignRoleSchema.safeParse({ role_id: 3, shop_id: 12 }).success).toBe(true)
    expect(assignRoleSchema.safeParse({ role_id: 3, shop_id: null }).success).toBe(true)
  })

  it('rejects missing or invalid role IDs', () => {
    expect(assignRoleSchema.safeParse({ role_id: 0, shop_id: null }).success).toBe(false)
    expect(assignRoleSchema.safeParse({ role_id: '3', shop_id: null }).success).toBe(false)
  })
})
