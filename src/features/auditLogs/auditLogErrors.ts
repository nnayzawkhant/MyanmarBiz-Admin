export function getAuditLogErrorStatus(error: unknown): number | undefined {
  if (typeof error !== 'object' || error === null || !('status' in error)) return undefined
  return typeof error.status === 'number' ? error.status : undefined
}

export function getAuditLogErrorMessage(error: unknown): string {
  const status = getAuditLogErrorStatus(error)
  if (status === 422) return 'Some audit log filters were not accepted. Review the filter values and try again.'
  if (status === 429) return 'Too many requests. Wait a moment and retry.'
  if (status !== undefined && status >= 500) return 'The audit log service is temporarily unavailable.'
  if (typeof error === 'object' && error !== null && 'status' in error && error.status === 'FETCH_ERROR') {
    return 'Unable to reach the audit log service. Check your connection and retry.'
  }
  return 'Unable to load audit logs.'
}
