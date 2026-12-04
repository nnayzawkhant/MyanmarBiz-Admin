import type { PaginatedMeta } from '../../types/api'

export type UserStatus = 'active' | 'pending' | 'suspended' | 'disabled'

export interface UserRole {
  id?: number
  name: string
  slug: string
  shop_id: number | null
}

export interface UserShopSummary {
  id: number
  name: string
}

export interface PlatformUser {
  id: number
  name: string
  email: string
  phone: string | null
  status: UserStatus
  roles: UserRole[]
  owned_shops?: UserShopSummary[]
  created_at?: string | null
  last_login_at?: string | null
  updated_at?: string | null
}

export interface PlatformRole {
  id: number
  name: string
  slug: string
  description: string | null
  permissions: Array<{ id: number; slug: string }>
}

export interface UserListParams {
  page: number
  per_page: number
  search?: string
  status?: UserStatus
}

export interface UserListResponse {
  users: PlatformUser[]
  pagination: PaginatedMeta
}

export interface PlatformRoleListResponse {
  roles: PlatformRole[]
  pagination: PaginatedMeta
}

export interface AssignUserRoleRequest {
  userId: number
  role_id: number
  shop_id: number | null
}

export interface UserStatusRequest {
  userId: number
  status: UserStatus
}

export interface UserRoleAssignment {
  id: number
  user_id: number
  role_id: number
  shop_id: number | null
}
