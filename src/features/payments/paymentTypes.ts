import type { PaginatedMeta } from '../../types/api'

export type SubscriptionPaymentStatus = 'pending' | 'paid' | 'failed' | 'cancelled'

export interface SubscriptionPayment {
  id: number
  shop_id: number
  shop_name: string
  subscription_id: number
  plan: string
  amount: string
  currency: string
  status: SubscriptionPaymentStatus
  method: string | null
  reference: string | null
  paid_at: string | null
  created_at: string | null
}

export interface SubscriptionPaymentListParams {
  page: number
  per_page: number
  status?: SubscriptionPaymentStatus
}

export interface SubscriptionPaymentListResponse {
  payments: SubscriptionPayment[]
  pagination: PaginatedMeta
}

export interface VerifySubscriptionPaymentRequest {
  id: number
  reference?: string
}

export interface SubscriptionPaymentActionResponse {
  id: number
  status: SubscriptionPaymentStatus
}
