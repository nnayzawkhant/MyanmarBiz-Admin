import { useCallback, useMemo } from 'react'
import { Alert, Button, Stack } from '@mui/material'
import { Navigate, useSearchParams, useNavigate } from 'react-router-dom'
import type { GridPaginationModel } from '@mui/x-data-grid'
import { PageContainer } from '../../components/common/PageContainer'
import { PageHeader } from '../../components/common/PageHeader'
import { EmptyState } from '../../components/common/EmptyState'
import { ErrorState } from '../../components/feedback/ErrorState'
import { ErrorAlert } from '../../components/feedback/ErrorAlert'
import { useAppSelector } from '../../app/hooks'
import { UserFilters } from '../../features/users/components/UserFilters'
import { UserTable } from '../../features/users/components/UserTable'
import { useGetUsersQuery } from '../../features/users/userApi'
import { canManageUser } from '../../features/users/userSelectors'
import type { UserStatus } from '../../features/users/userTypes'

const userStatuses: UserStatus[] = ['active', 'pending', 'suspended', 'disabled']
const pageSizes = [10, 20, 50, 100]

function readPositiveInt(value: string | null, fallback: number, max = Number.MAX_SAFE_INTEGER): number {
  const parsed = Number(value)
  return Number.isInteger(parsed) && parsed > 0 && parsed <= max ? parsed : fallback
}

function isHttpError(error: unknown, status: number): boolean {
  return typeof error === 'object' && error !== null && 'status' in error && error.status === status
}

export function UserListPage() {
  const navigate = useNavigate()
  const [searchParams, setSearchParams] = useSearchParams()
  const state = useAppSelector((current) => current)
  const mayView = canManageUser(state, 'platform.users.view')
  const search = searchParams.get('search') ?? ''
  const rawStatus = searchParams.get('status') ?? ''
  const status = userStatuses.includes(rawStatus as UserStatus) ? rawStatus as UserStatus : ''
  const page = readPositiveInt(searchParams.get('page'), 1)
  const requestedPerPage = readPositiveInt(searchParams.get('per_page'), 20, 100)
  const perPage = pageSizes.includes(requestedPerPage) ? requestedPerPage : 20
  const query = useMemo(() => ({
    page,
    per_page: perPage,
    ...(search ? { search } : {}),
    ...(status ? { status } : {}),
  }), [page, perPage, search, status])
  const { data, isLoading, isFetching, isError, error, refetch } = useGetUsersQuery(query, { skip: !mayView })

  const updateParams = useCallback((updates: Record<string, string | undefined>) => {
    const next = new URLSearchParams(searchParams)
    for (const [key, value] of Object.entries(updates)) {
      if (value) next.set(key, value)
      else next.delete(key)
    }
    setSearchParams(next)
  }, [searchParams, setSearchParams])
  const commitSearch = useCallback(
    (value: string) => updateParams({ search: value.trim() || undefined, page: undefined }),
    [updateParams],
  )

  const handlePagination = (model: GridPaginationModel) => {
    updateParams({
      page: model.pageSize !== perPage || model.page === 0 ? undefined : String(model.page + 1),
      per_page: model.pageSize === 20 ? undefined : String(model.pageSize),
    })
  }
  const clearFilters = () => setSearchParams(new URLSearchParams())

  if (!mayView) return <Navigate to="/errors/403" replace />
  if (isError && isHttpError(error, 403)) return <Navigate to="/errors/403" replace />
  if (isError && isHttpError(error, 404)) return <Navigate to="/errors/404" replace />

  return (
    <PageContainer>
      <PageHeader
        title="Users"
        description="Manage platform users, roles, access and account status."
        breadcrumbs={[{ label: 'Dashboard', to: '/dashboard' }, { label: 'Users' }]}
      />
      <Alert severity="info" sx={{ mb: 2 }}>
        The current API supports listing, viewing, status changes, and adding role assignments. User creation, profile editing, role removal, account deletion, and password reset require backend endpoints that are not currently available.
      </Alert>
      {isError && data && <ErrorAlert message="Unable to refresh users. Showing the most recently loaded results." onRetry={() => void refetch()} />}
      <UserFilters
        key={search}
        search={search}
        status={status}
        onSearchChange={commitSearch}
        onStatusChange={(value) => updateParams({ status: value || undefined, page: undefined })}
        onClear={clearFilters}
      />
      {isError && !data
        ? <ErrorState title="Users unavailable" message="Unable to load platform users." onRetry={() => void refetch()} />
        : data?.users.length === 0 && !isFetching
          ? <EmptyState
            title={search || status ? 'No users match your search or filters.' : 'No platform users found'}
            description={search || status ? 'Try adjusting your search or clear the filters.' : undefined}
            action={search || status ? <Button onClick={clearFilters}>Clear filters</Button> : undefined}
          />
          : (
            <Stack spacing={1}>
              {isFetching && !isLoading && <Alert severity="info" sx={{ py: 0 }}>Updating user results…</Alert>}
              <UserTable
                rows={data?.users ?? []}
                loading={isLoading || isFetching}
                rowCount={data?.pagination.total ?? 0}
                paginationModel={{ page: page - 1, pageSize: perPage }}
                onPaginationModelChange={handlePagination}
                onView={(user) => navigate(`/users/${user.id}`)}
              />
            </Stack>
          )}
    </PageContainer>
  )
}
