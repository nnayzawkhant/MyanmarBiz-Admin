function getStatus(error: unknown): number | undefined {
  if (typeof error !== 'object' || error === null || !('status' in error)) return undefined
  return typeof error.status === 'number' ? error.status : undefined
}

function getValidationMessage(error: unknown): string | undefined {
  if (typeof error !== 'object' || error === null || !('data' in error)) return undefined
  const data = error.data
  if (typeof data !== 'object' || data === null) return undefined

  if ('errors' in data && typeof data.errors === 'object' && data.errors !== null) {
    const firstError = Object.values(data.errors).flatMap((messages) =>
      Array.isArray(messages) ? messages : [],
    ).find((message): message is string => typeof message === 'string')
    if (firstError) return firstError
  }

  return 'message' in data && typeof data.message === 'string' ? data.message : undefined
}

export function getApiErrorMessage(error: unknown, fallback: string): string {
  const status = getStatus(error)
  if (status === 401) return 'Your session has expired. Sign in again.'
  if (status === 403) return 'You do not have permission to perform this action.'
  if (status === 404) return 'The requested record could not be found.'
  if (status === 422) return getValidationMessage(error) ?? 'Check the information and try again.'
  if (status !== undefined && status >= 500) return 'The server could not complete the request. Please try again.'
  if (typeof error === 'object' && error !== null && 'status' in error && error.status === 'FETCH_ERROR') {
    return 'The API is unavailable. Check your connection and try again.'
  }
  return getValidationMessage(error) ?? fallback
}

export function getAuthenticationErrorMessage(error: unknown): string {
  const status = getStatus(error)

  if (
    typeof error === 'object'
    && error !== null
    && 'status' in error
    && error.status === 'CUSTOM_ERROR'
    && 'error' in error
    && typeof error.error === 'string'
    && error.error.includes('VITE_API_BASE_URL')
  ) {
    return 'The Admin API URL is not configured. Contact your administrator.'
  }
  if (status === 401) return 'The email or password is incorrect, or your session has expired.'
  if (status === 403) return 'You do not have permission to access the Platform Admin.'
  if (status === 422) return getValidationMessage(error) ?? 'Check the information and try again.'
  if (status === 429) return 'Too many sign-in attempts. Please wait a moment and try again.'
  if (status !== undefined && status >= 500) return 'Something went wrong. Please try again.'
  if (typeof error === 'object' && error !== null && 'status' in error && error.status === 'FETCH_ERROR') {
    return 'The API is unavailable. Check your connection and try again.'
  }

  return getValidationMessage(error) ?? 'Sign in failed. Verify your credentials and try again.'
}
