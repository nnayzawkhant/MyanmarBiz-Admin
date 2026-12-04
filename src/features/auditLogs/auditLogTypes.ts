import type { PaginatedMeta } from '../../types/api'

export interface AuditLogActor {
  id: number
  name: string
  email: string
}

export interface AuditLogShop {
  id: number
  name: string
}

export interface AuditLog {
  id: number
  user: AuditLogActor | null
  shop: AuditLogShop | null
  action: string
  module: string
  entity_type: string | null
  entity_id: number | null
  old_values: Record<string, unknown> | null
  new_values: Record<string, unknown> | null
  ip_address: string | null
  user_agent: string | null
  timestamp: string | null
}

export interface AuditLogListParams {
  page: number
  per_page: number
  action?: string
  module?: string
  user_id?: number
  from?: string
  to?: string
}

export interface AuditLogListResponse {
  logs: AuditLog[]
  pagination: PaginatedMeta
}
