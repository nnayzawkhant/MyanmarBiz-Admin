import type { RootState } from '../../app/store'
import { reportPermission } from './reportConstants'

export function canViewPlatformReports(state: RootState): boolean {
  const permissions = state.permissions.permissions
  return permissions === null || permissions.includes(reportPermission)
}
