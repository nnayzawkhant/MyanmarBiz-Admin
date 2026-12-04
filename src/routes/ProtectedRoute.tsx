import { Navigate, useLocation } from 'react-router-dom'
import type { ReactNode } from 'react'
import { getAccessToken } from '../api/tokenVault'
import { useCurrentUserQuery } from '../features/auth/authApi'
import { useGetDashboardQuery } from '../features/dashboard/dashboardApi'
import { PageLoader } from '../components/feedback/PageLoader'
import { ErrorState } from '../components/feedback/ErrorState'
import { useAppSelector } from '../app/hooks'
import { selectAuthInitialized } from '../features/auth/authSelectors'

function hasHttpStatus(error: unknown, status: number): boolean {
  return typeof error === 'object' && error !== null && 'status' in error && error.status === status
}

export function ProtectedRoute({ children }: { children: ReactNode }) {
  const location = useLocation()
  const initialized = useAppSelector(selectAuthInitialized)
  const hasToken = Boolean(getAccessToken())
  const user = useCurrentUserQuery(undefined, { skip: !hasToken })
  const platformAccess = useGetDashboardQuery(undefined, { skip: !user.data })

  if (!hasToken) return <Navigate to="/login" replace state={{ from: location.pathname }} />
  if (!initialized) return <PageLoader />
  if (user.isLoading || (!user.isError && !user.data)) return <PageLoader />
  if (user.isError) {
    if (hasHttpStatus(user.error, 401)) return <Navigate to="/login" replace state={{ from: location.pathname }} />
    return <ErrorState message="We could not verify your account. Check the API connection and try again." onRetry={() => void user.refetch()} />
  }

  if (platformAccess.isLoading || (!platformAccess.isError && !platformAccess.data)) return <PageLoader />
  if (platformAccess.isError) {
    if (hasHttpStatus(platformAccess.error, 403)) return <Navigate to="/errors/403" replace />
    if (hasHttpStatus(platformAccess.error, 401)) return <Navigate to="/login" replace state={{ from: location.pathname }} />
    return <ErrorState message="Platform access could not be verified. Check the API connection and try again." onRetry={() => void platformAccess.refetch()} />
  }

  return children
}
