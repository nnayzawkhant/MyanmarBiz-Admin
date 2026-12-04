import { describe, expect, it } from 'vitest'
import { roleEditSchema, roleFormSchema } from './roleValidation'

describe('role form validation', () => {
  it('requires a valid name and role code on create', () => {
    expect(roleFormSchema.safeParse({ name: '', slug: 'support_agent', description: '', permission_ids: [] }).success).toBe(false)
    expect(roleFormSchema.safeParse({ name: 'Support', slug: 'support agent', description: '', permission_ids: [] }).success).toBe(false)
    expect(roleFormSchema.safeParse({ name: 'Support', slug: 'support_agent', description: '', permission_ids: [] }).success).toBe(true)
  })

  it('rejects role identifiers protected by the backend', () => {
    for (const slug of ['platform-owner', 'shop-owner', 'customer']) {
      expect(roleFormSchema.safeParse({ name: 'Reserved', slug, description: '', permission_ids: [] }).success).toBe(false)
    }
  })

  it('allows editable details without changing the role code', () => {
    expect(roleEditSchema.safeParse({ name: 'Support', description: '', permission_ids: [1, 2] }).success).toBe(true)
  })
})
