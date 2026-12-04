import type { RootState } from '../../app/store'

export function canManageShop(state: RootState, permission: string): boolean {
  const permissions = state.permissions.permissions
  return permissions === null || permissions.includes(permission)
}
