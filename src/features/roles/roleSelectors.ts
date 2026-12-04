import type { RootState } from '../../app/store'

export function canManageRole(state: RootState, permission: string): boolean {
  const permissions = state.permissions.permissions
  return permissions === null || permissions.includes(permission)
}

export function isProtectedRole(slug: string): boolean {
  return ['platform-owner', 'shop-owner', 'customer'].includes(slug)
}

export function isRoleReadOnly(slug: string): boolean {
  return slug === 'platform-owner'
}

export function togglePermission(selectedIds: number[], permissionId: number): number[] {
  const selected = new Set(selectedIds)
  if (selected.has(permissionId)) selected.delete(permissionId)
  else selected.add(permissionId)
  return [...selected]
}

export function setPermissionGroup(
  selectedIds: number[],
  entries: Array<{ id: number; slug: string }>,
  checked: boolean,
): number[] {
  const selected = new Set(selectedIds)
  for (const { id, slug } of entries) {
    if (slug.startsWith('platform.')) continue
    if (checked) selected.add(id)
    else selected.delete(id)
  }
  return [...selected]
}
