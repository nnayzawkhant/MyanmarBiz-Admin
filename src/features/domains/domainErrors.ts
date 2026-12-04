import type { DomainFormValues } from './domainValidation'

export type DomainFieldErrors = Partial<Record<keyof DomainFormValues, string>>

export interface DomainApiError {
  status?: number | string
  message: string
  fieldErrors: DomainFieldErrors
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

export function getDomainApiError(error: unknown, fallback: string): DomainApiError {
  const fieldErrors: DomainFieldErrors = {}
  if (typeof error !== 'object' || error === null || !('status' in error)) return { message: fallback, fieldErrors }
  const rawStatus = error.status
  const status = typeof rawStatus === 'number' || typeof rawStatus === 'string' ? rawStatus : undefined
  let message: string | undefined
  if ('data' in error && isRecord(error.data)) {
    if (typeof error.data.message === 'string') message = error.data.message
    if (isRecord(error.data.errors)) {
      for (const field of ['shop_id', 'label', 'is_primary'] as const) {
        const messages = error.data.errors[field]
        if (Array.isArray(messages) && typeof messages[0] === 'string') fieldErrors[field] = messages[0]
      }
    }
  }
  if (status === 'FETCH_ERROR') message = 'The API is unavailable. Check your connection and try again.'
  if (typeof status === 'number' && status >= 500) message = 'Something went wrong on the server. Please try again.'
  return { status, message: message ?? fallback, fieldErrors }
}
