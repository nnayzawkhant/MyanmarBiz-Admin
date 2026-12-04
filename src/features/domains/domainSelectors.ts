import type { RootState } from '../../app/store'

export function canManageDomain(state: RootState, permission = 'platform.domains.manage'): boolean {
  const permissions = state.permissions.permissions
  return permissions === null || permissions.includes(permission)
}

export function canApproveDomain(domain: { status: string }): boolean {
  return domain.status === 'verified'
}

export function canRejectDomain(domain: { status: string }): boolean {
  return domain.status !== 'active' && domain.status !== 'rejected'
}

export function canActivateDomain(domain: { status: string }): boolean {
  return domain.status === 'suspended'
}

export function canSuspendDomain(domain: { status: string }): boolean {
  return domain.status === 'active'
}
