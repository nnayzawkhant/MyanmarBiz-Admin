import type { ShopFormValues } from './shopValidation'

export type ShopFieldErrors = Partial<Record<keyof ShopFormValues, string>>

const formFields: Array<keyof ShopFormValues> = [
  'name',
  'owner_id',
  'description',
  'phone',
  'email',
  'address',
  'city',
  'township',
  'state',
  'country',
  'timezone',
  'currency',
]

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

interface ShopMutationError {
  status?: number | string
  message: string
  fieldErrors: ShopFieldErrors
}

export function getShopMutationError(error: unknown): ShopMutationError {
  if (typeof error !== 'object' || error === null || !('status' in error)) {
    return { message: 'Unable to save the shop. Please try again.', fieldErrors: {} }
  }

  const rawStatus = error.status
  const status = typeof rawStatus === 'number' || typeof rawStatus === 'string' ? rawStatus : undefined
  const fieldErrors: ShopFieldErrors = {}
  let serverMessage: string | undefined

  if ('data' in error && typeof error.data === 'object' && error.data !== null) {
    const data = error.data
    if ('message' in data && typeof data.message === 'string') serverMessage = data.message
    if ('errors' in data && isRecord(data.errors)) {
      const errors = data.errors
      for (const field of formFields) {
        const messages = errors[field]
        if (Array.isArray(messages) && typeof messages[0] === 'string') {
          fieldErrors[field] = messages[0]
        }
      }
    }
  }

  if (status === 422) {
    return {
      status,
      message: Object.keys(fieldErrors).length > 0
        ? 'Please review the highlighted fields.'
        : serverMessage ?? 'The shop details were not accepted.',
      fieldErrors,
    }
  }
  if (status === 403) return { status, message: 'You do not have permission to manage shops.', fieldErrors }
  if (status === 401) return { status, message: 'Your session has expired. Please sign in again.', fieldErrors }
  if (typeof status === 'number' && status >= 500) {
    return { status, message: 'Something went wrong on the server. Please try again.', fieldErrors }
  }
  if (status === 'FETCH_ERROR') {
    return { status, message: 'The API is unavailable. Check your connection and try again.', fieldErrors }
  }

  return { status, message: 'Unable to save the shop. Please try again.', fieldErrors }
}
