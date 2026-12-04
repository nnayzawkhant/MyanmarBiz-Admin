import { Alert, Button, Stack } from '@mui/material'
import ArrowBackOutlinedIcon from '@mui/icons-material/ArrowBackOutlined'
import EditOutlinedIcon from '@mui/icons-material/EditOutlined'
import { Navigate, useNavigate, useParams } from 'react-router-dom'
import { PageContainer } from '../../components/common/PageContainer'
import { PageHeader } from '../../components/common/PageHeader'
import { ErrorState } from '../../components/feedback/ErrorState'
import { PageLoader } from '../../components/feedback/PageLoader'
import { useAppSelector } from '../../app/hooks'
import { RoleOverview } from '../../features/roles/components/RoleOverview'
import { RolePermissionsCard } from '../../features/roles/components/RolePermissionsCard'
import { RoleUsersCard } from '../../features/roles/components/RoleUsersCard'
import { RoleActionMenu } from '../../features/roles/components/RoleActionMenu'
import { useGetRoleQuery } from '../../features/roles/roleApi'
import { canManageRole, isRoleReadOnly } from '../../features/roles/roleSelectors'

function isHttpError(error: unknown, status: number): boolean {
  return typeof error === 'object' && error !== null && 'status' in error && error.status === status
}

export function RoleDetailPage() {
  const navigate = useNavigate()
  const { roleId: rawId } = useParams()
  const id = Number(rawId)
  const state = useAppSelector((current) => current)
  const allowed = canManageRole(state, 'platform.roles.manage')
  const roleQuery = useGetRoleQuery(id, { skip: !allowed || !Number.isInteger(id) || id < 1 })

  if (!allowed) return <Navigate to="/errors/403" replace />
  if (!Number.isInteger(id) || id < 1) return <Navigate to="/errors/404" replace />
  if (roleQuery.isLoading) return <PageLoader />
  if (roleQuery.isError && isHttpError(roleQuery.error, 403)) return <Navigate to="/errors/403" replace />
  if (roleQuery.isError && isHttpError(roleQuery.error, 404)) return <Navigate to="/errors/404" replace />
  if (roleQuery.isError || !roleQuery.data) return <ErrorState title="Role unavailable" message="Unable to load this role." onRetry={() => void roleQuery.refetch()} />

  const role = roleQuery.data
  const canEdit = canManageRole(state, 'platform.roles.manage') && !isRoleReadOnly(role.slug)
  return (
    <PageContainer>
      <PageHeader
        title={role.name}
        description={`${role.slug}${role.description ? ` · ${role.description}` : ''}`}
        breadcrumbs={[{ label: 'Dashboard', to: '/dashboard' }, { label: 'Roles & Permissions', to: '/roles' }, { label: role.name }]}
        action={(
          <Stack direction="row" spacing={1} alignItems="center">
            <Button startIcon={<ArrowBackOutlinedIcon />} onClick={() => navigate('/roles')}>Back to roles</Button>
            {canEdit && <Button startIcon={<EditOutlinedIcon />} onClick={() => navigate(`/roles/${role.id}/edit`)}>Edit role</Button>}
            <RoleActionMenu role={role} />
          </Stack>
        )}
      />
      {roleQuery.isFetching && <Alert severity="info" sx={{ mb: 2 }}>Refreshing role…</Alert>}
      <Stack spacing={2.5}>
        <RoleOverview role={role} />
        <RolePermissionsCard role={role} />
        <RoleUsersCard />
      </Stack>
    </PageContainer>
  )
}
