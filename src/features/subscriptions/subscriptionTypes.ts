import type { PaginatedMeta } from '../../types/api'

export interface SubscriptionPlan {
  id: number
  name: string
  slug: string
  description: string | null
  price: string
  currency: string
  billing_interval: 'monthly' | 'yearly'
  trial_days: number
  is_active: boolean
  sort_order: number
  features: Record<string, string | number | boolean | null>
}

export interface SubscriptionPlanPayload {
  name: string
  slug: string
  description: string | null
  price: number
  currency: string
  billing_interval: 'monthly' | 'yearly'
  trial_days: number
  is_active: boolean
  sort_order: number
  features: Record<string, string | number | boolean | null>
}

export interface ShopSubscription {
  id: number
  shop_id: number
  shop_name: string
  plan_id: number
  plan_name: string
  status: string
  trial_ends_at: string | null
  starts_at: string | null
  ends_at: string | null
  next_billing_at: string | null
  cancelled_at: string | null
}

export interface SubscriptionListResponse {
  subscriptions: ShopSubscription[]
  pagination: PaginatedMeta
}
