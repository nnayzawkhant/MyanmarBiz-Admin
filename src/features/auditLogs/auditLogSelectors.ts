import type { RootState } from '../../app/store'
import { auditLogsPermission } from './auditLogConstants'

export function canViewAuditLogs(state: RootState): boolean {
  const permissions = state.permissions.permissions
  return permissions === null || permissions.includes(auditLogsPermission)
}
