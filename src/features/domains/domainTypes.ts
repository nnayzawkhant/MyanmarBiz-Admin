import type { PaginatedMeta } from '../../types/api'

export type DomainType = 'subdomain' | 'custom'
export type DomainStatus = 'pending' | 'verification_required' | 'verified' | 'active' | 'rejected' | 'suspended'
export type DomainSort = 'created_at' | '-created_at' | 'domain' | '-domain' | 'status' | '-status'

export interface DomainShopSummary {
  id: number
  name: string
  slug: string
  code: string
  status: string
  created_at?: string | null
}

export interface ShopDomain {
  id: number
  domain: string
  type: DomainType
  is_primary: boolean
  status: DomainStatus
  verified_at: string | null
  activated_at: string | null
  created_at: string | null
  shop: DomainShopSummary
}

export interface DomainListParams {
  page: number
  per_page: number
  status?: DomainStatus
  sort: DomainSort
}

export interface DomainListResponse {
  domains: ShopDomain[]
  pagination: PaginatedMeta
}

export interface DomainCreatePayload {
  shopId: number
  label: string
  is_primary: boolean
}

export type DomainAction = 'approve' | 'reject' | 'activate' | 'suspend'
