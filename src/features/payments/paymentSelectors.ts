import type { RootState } from '../../app/store'
import type { SubscriptionPayment } from './paymentTypes'

export const platformPaymentsPermission = 'platform.subscriptions.manage'

export function canManagePlatformPayments(state: RootState): boolean {
  const permissions = state.permissions.permissions
  return permissions === null || permissions.includes(platformPaymentsPermission)
}

export function canReviewPayment(payment: SubscriptionPayment): boolean {
  return payment.status === 'pending'
}
