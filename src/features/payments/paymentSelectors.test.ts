import { afterEach, describe, expect, it } from 'vitest'
import { store } from '../../app/store'
import { clearPermissions, setPermissions } from '../permissions/permissionSlice'
import { canManagePlatformPayments, canReviewPayment, platformPaymentsPermission } from './paymentSelectors'
import type { SubscriptionPayment } from './paymentTypes'

const pendingPayment: SubscriptionPayment = {
  id: 8,
  shop_id: 3,
  shop_name: 'Shop',
  subscription_id: 12,
  plan: 'Starter',
  amount: '25000.00',
  currency: 'MMK',
  status: 'pending',
  method: 'bank_transfer',
  reference: null,
  paid_at: null,
  created_at: '2026-01-01T00:00:00Z',
}

afterEach(() => {
  store.dispatch(clearPermissions())
})

describe('platform payment permissions and actions', () => {
  it('uses the backend permission instead of checking a role name', () => {
    store.dispatch(setPermissions([platformPaymentsPermission]))
    expect(canManagePlatformPayments(store.getState())).toBe(true)

    store.dispatch(setPermissions(['platform.dashboard.view']))
    expect(canManagePlatformPayments(store.getState())).toBe(false)
  })

  it('allows review actions only for pending payments', () => {
    expect(canReviewPayment(pendingPayment)).toBe(true)
    expect(canReviewPayment({ ...pendingPayment, status: 'paid' })).toBe(false)
    expect(canReviewPayment({ ...pendingPayment, status: 'failed' })).toBe(false)
  })
})
