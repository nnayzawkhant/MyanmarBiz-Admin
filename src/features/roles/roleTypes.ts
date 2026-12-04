import type { PaginatedMeta } from '../../types/api'

export interface Permission {
  id: number
  name: string
  slug: string
  module: string
  description: string | null
}

export interface Role {
  id: number
  name: string
  slug: string
  description: string | null
  permissions?: Array<{ id?: number; slug: string }>
  permission_ids?: number[]
}

export interface RoleUser {
  id: number
  name: string
  email: string
  status?: string
}

export interface RoleListParams {
  page: number
  per_page: number
}

export interface RoleListResponse {
  roles: Role[]
  pagination: PaginatedMeta
}

export interface PermissionListResponse {
  permissions: Permission[]
  pagination: PaginatedMeta
}

export interface CreateRolePayload {
  name: string
  slug: string
  description?: string | null
  permission_ids: number[]
}

export interface UpdateRolePayload {
  id: number
  name: string
  description: string | null
  permission_ids: number[]
}

export interface RoleMutationResponse {
  role: Role
}
