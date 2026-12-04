function getStatus(error: unknown): number | undefined {
  if (typeof error !== 'object' || error === null || !('status' in error)) return undefined
  return typeof error.status === 'number' ? error.status : undefined
}

function getBackendMessage(error: unknown): string | undefined {
  if (typeof error !== 'object' || error === null || !('data' in error)) return undefined
  const data = error.data
  if (typeof data !== 'object' || data === null) return undefined
  if ('message' in data && typeof data.message === 'string') return data.message
  if ('errors' in data && typeof data.errors === 'object' && data.errors !== null) {
    const message = Object.values(data.errors)
      .flatMap((messages) => Array.isArray(messages) ? messages : [])
      .find((item): item is string => typeof item === 'string')
    if (message) return message
  }
  return undefined
}

export function getPaymentErrorMessage(error: unknown, fallback: string): string {
  const status = getStatus(error)
  if (status === 409) return 'This payment can no longer be reviewed. Refresh the payment and try again.'
  if (status === 422) return getBackendMessage(error) ?? 'The payment details were not accepted.'
  if (status === 429) return 'Too many requests. Wait a moment and try again.'
  if (status !== undefined && status >= 500) return 'The payment service is temporarily unavailable.'
  if (typeof error === 'object' && error !== null && 'status' in error && error.status === 'FETCH_ERROR') {
    return 'Unable to reach the payment service. Check your connection and try again.'
  }
  return getBackendMessage(error) ?? fallback
}

export function getPaymentErrorStatus(error: unknown): number | undefined {
  return getStatus(error)
}
