interface UserApiError {
  status?: number | string
  message: string
}

export function getUserApiError(error: unknown, fallback: string): UserApiError {
  if (typeof error !== 'object' || error === null || !('status' in error)) {
    return { message: fallback }
  }

  const rawStatus = error.status
  const status = typeof rawStatus === 'number' || typeof rawStatus === 'string' ? rawStatus : undefined
  if ('data' in error && typeof error.data === 'object' && error.data !== null && 'message' in error.data && typeof error.data.message === 'string') {
    return { status, message: error.data.message }
  }
  if (status === 'FETCH_ERROR') return { status, message: 'The API is unavailable. Check your connection and try again.' }
  if (typeof status === 'number' && status >= 500) return { status, message: 'Something went wrong on the server. Please try again.' }
  return { status, message: fallback }
}
