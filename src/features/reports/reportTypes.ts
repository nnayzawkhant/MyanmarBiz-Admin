export type ReportPreset =
  | 'today'
  | 'yesterday'
  | 'last_7_days'
  | 'last_30_days'
  | 'this_month'
  | 'last_month'
  | 'this_year'
  | 'custom'

export interface ReportDateRange {
  from: string
  to: string
}

export interface PlatformReportOverview {
  from: string
  to: string
  shops_created: number
  users_registered: number
  subscriptions_by_status: Record<string, number>
}

export interface PlatformDashboardCounts {
  shops: {
    total: number
    active: number
    pending: number
    suspended: number
  }
  subscriptions: Record<string, number>
}
