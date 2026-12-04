import type { PaginatedMeta } from '../../types/api'

export type ShopStatus = 'pending' | 'active' | 'suspended' | 'inactive'

export interface ShopOwner {
  id: number
  name: string
  email: string
  phone: string | null
  status: string
  joined_at?: string | null
}

export interface Shop {
  id: number
  name: string
  slug: string
  code: string
  status: ShopStatus
  description: string | null
  phone: string | null
  email: string | null
  address: string | null
  city: string | null
  township: string | null
  state: string | null
  country: string
  timezone: string
  currency: string
  created_at: string | null
  updated_at: string | null
  owner_id?: number
  owner?: ShopOwner | null
  primary_domain?: string | null
  subscription?: { status: string; plan_name?: string | null } | null
}

export interface ShopListQuery {
  page: number
  per_page: number
  search?: string
  status?: ShopStatus
  sort: 'created_at' | '-created_at' | 'name' | '-name' | 'status' | '-status'
}

export interface ShopListResponse {
  shops: Shop[]
  pagination: PaginatedMeta
}

export interface CreateShopRequest {
  name: string
  owner_id: number
  description?: string | null
  phone?: string | null
  email?: string | null
  address?: string | null
  city?: string | null
  township?: string | null
  state?: string | null
  country: string
  timezone: string
  currency: string
}

export type UpdateShopRequest = Omit<CreateShopRequest, 'owner_id'>

export interface PlatformUserRole {
  name: string
  slug: string
  shop_id: number | null
}

export interface PlatformUser {
  id: number
  name: string
  email: string
  phone: string | null
  status: string
  roles: PlatformUserRole[]
  owned_shops: Array<{ id: number; name: string }>
  created_at: string | null
}

export interface PlatformUserListResponse {
  users: PlatformUser[]
  pagination: PaginatedMeta
}

export interface PlatformUserQuery {
  search: string
  page: number
  per_page: number
  status: 'active'
}
