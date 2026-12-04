import type { PaginatedMeta } from '../../types/api'

export type ModeratableProductStatus = 'active' | 'draft' | 'archived'

export interface ModeratableProduct {
  id: number
  name: string
  sku: string
  shop_id: number
  shop_name: string
  currency: string | null
  category_name: string | null
  selling_price: string
  status: ModeratableProductStatus
  created_at: string | null
}

export interface ProductModerationParams {
  page: number
  per_page: number
  search?: string
  status?: ModeratableProductStatus
}

export interface ProductModerationListResponse {
  products: ModeratableProduct[]
  pagination: PaginatedMeta
}
