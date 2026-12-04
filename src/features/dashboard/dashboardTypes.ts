export interface DashboardShopCounts {
  total: number
  active: number
  pending: number
  suspended: number
}

export interface DashboardUserCounts {
  total: number
  active: number
  pending: number
}

export interface DashboardSeries {
  labels: string[]
  values: Array<number | string>
}

export interface DashboardShop {
  id: number
  name: string
  domain?: string | null
  logo_url?: string | null
  status: string
  created_at: string | null
}

export interface DashboardActivity {
  id: number | string
  action: string
  user_name?: string | null
  shop_name?: string | null
  created_at: string
}

export interface DashboardSummary {
  shops: DashboardShopCounts
  users: DashboardUserCounts
  subscriptions: Record<string, number>
  pending_domains: number
  recent_shops?: DashboardShop[]
  shop_growth?: DashboardSeries
  recent_activities?: DashboardActivity[]
}
