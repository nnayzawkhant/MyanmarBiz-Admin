import type { ReactNode } from 'react'
import { useAppSelector } from '../app/hooks'
import { ForbiddenPage } from '../pages/errors/ForbiddenPage'

export function PermissionGate({ permission, children }: { permission: string; children: ReactNode }) {
  const permissions = useAppSelector((state) => state.permissions.permissions)
  if (permissions && !permissions.includes(permission)) return <ForbiddenPage />
  return children
}
