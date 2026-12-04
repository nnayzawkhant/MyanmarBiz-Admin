import { Alert, Button, Stack } from '@mui/material'
import ArrowBackOutlinedIcon from '@mui/icons-material/ArrowBackOutlined'
import { Navigate, useNavigate, useParams } from 'react-router-dom'
import { PageContainer } from '../../components/common/PageContainer'
import { PageHeader } from '../../components/common/PageHeader'
import { ErrorState } from '../../components/feedback/ErrorState'
import { PageLoader } from '../../components/feedback/PageLoader'
import { UserActivityCard } from '../../features/users/components/UserActivityCard'
import { UserActionMenu } from '../../features/users/components/UserActionMenu'
import { UserOverview } from '../../features/users/components/UserOverview'
import { UserRolesCard } from '../../features/users/components/UserRolesCard'
import { UserShopsCard } from '../../features/users/components/UserShopsCard'
import { useGetUserQuery } from '../../features/users/userApi'
import { canManageUser } from '../../features/users/userSelectors'
import { useAppSelector } from '../../app/hooks'

function isHttpError(error: unknown, status: number): boolean {
  return typeof error === 'object' && error !== null && 'status' in error && error.status === status
}

export function UserDetailPage() {
  const navigate = useNavigate()
  const params = useParams()
  const userId = Number(params.userId)
  const state = useAppSelector((current) => current)
  const mayView = canManageUser(state, 'platform.users.view')
  const query = useGetUserQuery(userId, { skip: !mayView || !Number.isInteger(userId) || userId < 1 })

  if (!mayView) return <Navigate to="/errors/403" replace />
  if (!Number.isInteger(userId) || userId < 1) return <Navigate to="/errors/404" replace />
  if (query.isLoading) return <PageLoader />
  if (query.isError && isHttpError(query.error, 403)) return <Navigate to="/errors/403" replace />
  if (query.isError && isHttpError(query.error, 404)) return <Navigate to="/errors/404" replace />
  if (query.isError || !query.data) return <ErrorState title="User unavailable" message="Unable to load this platform user." onRetry={() => void query.refetch()} />

  const user = query.data
  return (
    <PageContainer>
      <PageHeader
        title={user.name}
        description="Platform user account and role assignments."
        breadcrumbs={[{ label: 'Dashboard', to: '/dashboard' }, { label: 'Users', to: '/users' }, { label: 'User details' }]}
        action={(
          <Stack direction="row" spacing={1} alignItems="center">
            <Button startIcon={<ArrowBackOutlinedIcon />} onClick={() => navigate('/users')}>Back to users</Button>
            <UserActionMenu user={user} />
          </Stack>
        )}
      />
      {query.isFetching && <Alert severity="info" sx={{ mb: 2 }}>Refreshing user information…</Alert>}
      <Stack spacing={2.5}>
        <UserOverview user={user} />
        <UserRolesCard user={user} />
        <UserShopsCard shops={user.owned_shops} />
        <UserActivityCard />
      </Stack>
    </PageContainer>
  )
}
