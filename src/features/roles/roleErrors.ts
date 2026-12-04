import type { RoleFormValues } from './roleValidation'

export type RoleFieldErrors = Partial<Record<keyof RoleFormValues, string>>

interface RoleApiError {
  status?: number | string
  message: string
  fieldErrors: RoleFieldErrors
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

export function getRoleMutationError(error: unknown): RoleApiError {
  const fieldErrors: RoleFieldErrors = {}
  if (typeof error !== 'object' || error === null || !('status' in error)) {
    return { message: 'Unable to save the role. Please try again.', fieldErrors }
  }
  const rawStatus = error.status
  const status = typeof rawStatus === 'number' || typeof rawStatus === 'string' ? rawStatus : undefined
  let serverMessage: string | undefined
  if ('data' in error && isRecord(error.data)) {
    if (typeof error.data.message === 'string') serverMessage = error.data.message
    if (isRecord(error.data.errors)) {
      for (const field of ['name', 'slug', 'description', 'permission_ids'] as const) {
        const messages = error.data.errors[field]
        if (Array.isArray(messages) && typeof messages[0] === 'string') {
          fieldErrors[field] = messages[0]
        }
      }
    }
  }
  if (status === 422) return { status, message: serverMessage ?? 'Review the highlighted role fields.', fieldErrors }
  if (status === 403) return { status, message: 'You do not have permission to manage roles.', fieldErrors }
  if (status === 401) return { status, message: 'Your session has expired. Please sign in again.', fieldErrors }
  if (status === 'FETCH_ERROR') return { status, message: 'The API is unavailable. Check your connection and try again.', fieldErrors }
  return { status, message: serverMessage ?? 'Unable to save the role. Please try again.', fieldErrors }
}
