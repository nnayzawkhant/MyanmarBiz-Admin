import { useCallback, useMemo } from 'react'
import { Alert, Button, Stack } from '@mui/material'
import AddOutlinedIcon from '@mui/icons-material/AddOutlined'
import { Navigate, useNavigate, useSearchParams } from 'react-router-dom'
import type { GridPaginationModel } from '@mui/x-data-grid'
import { PageContainer } from '../../components/common/PageContainer'
import { PageHeader } from '../../components/common/PageHeader'
import { EmptyState } from '../../components/common/EmptyState'
import { ErrorState } from '../../components/feedback/ErrorState'
import { ErrorAlert } from '../../components/feedback/ErrorAlert'
import { useAppSelector } from '../../app/hooks'
import { canManageRole } from '../../features/roles/roleSelectors'
import { useGetRolesQuery } from '../../features/roles/roleApi'
import { RoleTable } from '../../features/roles/components/RoleTable'

const pageSizes = [10, 20, 50, 100]

function readPositiveInt(value: string | null, fallback: number, max = Number.MAX_SAFE_INTEGER): number {
  const parsed = Number(value)
  return Number.isInteger(parsed) && parsed > 0 && parsed <= max ? parsed : fallback
}

function isHttpError(error: unknown, status: number): boolean {
  return typeof error === 'object' && error !== null && 'status' in error && error.status === status
}

export function RoleListPage() {
  const navigate = useNavigate()
  const [searchParams, setSearchParams] = useSearchParams()
  const state = useAppSelector((current) => current)
  const allowed = canManageRole(state, 'platform.roles.manage')
  const page = readPositiveInt(searchParams.get('page'), 1)
  const requestedSize = readPositiveInt(searchParams.get('per_page'), 20, 100)
  const perPage = pageSizes.includes(requestedSize) ? requestedSize : 20
  const query = useMemo(() => ({ page, per_page: perPage }), [page, perPage])
  const { data, isLoading, isFetching, isError, error, refetch } = useGetRolesQuery(query, { skip: !allowed })

  const handlePagination = useCallback((model: GridPaginationModel) => {
    const next = new URLSearchParams(searchParams)
    if (model.pageSize === 20) next.delete('per_page')
    else next.set('per_page', String(model.pageSize))
    if (model.page === 0 || model.pageSize !== perPage) next.delete('page')
    else next.set('page', String(model.page + 1))
    setSearchParams(next)
  }, [perPage, searchParams, setSearchParams])

  if (!allowed) return <Navigate to="/errors/403" replace />
  if (isError && isHttpError(error, 403)) return <Navigate to="/errors/403" replace />

  return (
    <PageContainer>
      <PageHeader
        title="Roles & Permissions"
        description="Manage platform roles and access permissions."
        breadcrumbs={[{ label: 'Dashboard', to: '/dashboard' }, { label: 'Roles & Permissions' }]}
        action={<Button variant="contained" startIcon={<AddOutlinedIcon />} onClick={() => navigate('/roles/create')}>Create role</Button>}
      />
      <Alert severity="info" sx={{ mb: 2 }}>
        The Laravel API supports paginated roles, create/update/delete, and role-permission updates. It does not support role search, status/system filters, sorting, role-user lists, or role counts. Only pagination is exposed here.
      </Alert>
      {isError && data && <ErrorAlert message="Unable to refresh roles. Showing the most recently loaded results." onRetry={() => void refetch()} />}
      {isError && !data
        ? <ErrorState title="Roles unavailable" message="Unable to load platform roles." onRetry={() => void refetch()} />
        : data?.roles.length === 0 && !isFetching
          ? <EmptyState
            title="No roles found"
            description="Create a role to define access permissions."
            action={<Button variant="contained" onClick={() => navigate('/roles/create')}>Create role</Button>}
          />
          : (
            <Stack spacing={1}>
              {isFetching && !isLoading && <Alert severity="info" sx={{ py: 0 }}>Updating role results…</Alert>}
              <RoleTable
                rows={data?.roles ?? []}
                loading={isLoading || isFetching}
                rowCount={data?.pagination.total ?? 0}
                paginationModel={{ page: page - 1, pageSize: perPage }}
                onPaginationModelChange={handlePagination}
                onView={(role) => navigate(`/roles/${role.id}`)}
              />
            </Stack>
          )}
    </PageContainer>
  )
}
