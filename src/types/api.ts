export interface ApiEnvelope<T> {
  success: boolean
  message: string
  data: T
  meta: Record<string, unknown>
}

export interface ApiErrorEnvelope {
  success: false
  message: string
  errors: Record<string, string[]> | string[]
}

export interface PaginatedMeta {
  current_page: number
  per_page: number
  total: number
  last_page: number
  from: number | null
  to: number | null
}
