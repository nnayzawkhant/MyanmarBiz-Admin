import type { RootState } from '../../app/store'

export function canManageUser(state: RootState, permission: string): boolean {
  const permissions = state.permissions.permissions
  return permissions === null || permissions.includes(permission)
}
