import { describe, expect, it } from 'vitest'
import { domainFormSchema } from './domainValidation'

describe('platform subdomain validation', () => {
  it('requires a shop and a label', () => {
    expect(domainFormSchema.safeParse({ shop_id: 0, label: '', is_primary: false }).success).toBe(false)
  })

  it('accepts labels that match the backend format', () => {
    expect(domainFormSchema.safeParse({ shop_id: 8, label: 'shop-2026', is_primary: true }).success).toBe(true)
  })

  it('rejects uppercase, spaces, and leading or trailing hyphens', () => {
    for (const label of ['MyShop', 'my shop', '-shop', 'shop-']) {
      expect(domainFormSchema.safeParse({ shop_id: 8, label, is_primary: false }).success).toBe(false)
    }
  })
})
