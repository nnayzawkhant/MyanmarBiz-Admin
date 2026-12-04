import { useCallback, useMemo } from 'react'
import { Alert, Button, Stack } from '@mui/material'
import AddOutlinedIcon from '@mui/icons-material/AddOutlined'
import { Navigate, useNavigate, useSearchParams } from 'react-router-dom'
import type { GridPaginationModel, GridSortModel } from '@mui/x-data-grid'
import { PageContainer } from '../../components/common/PageContainer'
import { PageHeader } from '../../components/common/PageHeader'
import { EmptyState } from '../../components/common/EmptyState'
import { ErrorState } from '../../components/feedback/ErrorState'
import { ShopFilters } from '../../features/shops/components/ShopFilters'
import { ShopTable } from '../../features/shops/components/ShopTable'
import { useGetShopsQuery } from '../../features/shops/shopApi'
import { canManageShop } from '../../features/shops/shopPermissions'
import type { ShopStatus } from '../../features/shops/shopTypes'
import { useAppSelector } from '../../app/hooks'
import { ErrorAlert } from '../../components/feedback/ErrorAlert'

const validStatuses: ShopStatus[] = ['pending', 'active', 'suspended', 'inactive']
const validSorts = ['created_at', '-created_at', 'name', '-name', 'status', '-status'] as const
type ShopSort = typeof validSorts[number]

function isHttpError(error: unknown, status: number): boolean {
  return typeof error === 'object' && error !== null && 'status' in error && error.status === status
}

function readPositiveInt(value: string | null, fallback: number, max = Number.MAX_SAFE_INTEGER): number {
  const parsed = Number(value)
  return Number.isInteger(parsed) && parsed > 0 && parsed <= max ? parsed : fallback
}

export function ShopListPage() {
  const navigate = useNavigate()
  const [searchParams, setSearchParams] = useSearchParams()
  const state = useAppSelector((current) => current)
  const mayCreate = canManageShop(state, 'platform.shops.create')
  const searchFromUrl = searchParams.get('search') ?? ''
  const statusValue = searchParams.get('status') ?? ''
  const status = validStatuses.includes(statusValue as ShopStatus) ? statusValue as ShopStatus : ''
  const page = readPositiveInt(searchParams.get('page'), 1)
  const perPage = readPositiveInt(searchParams.get('per_page'), 20, 100)
  const rawSort = searchParams.get('sort') ?? '-created_at'
  const sort: ShopSort = validSorts.includes(rawSort as ShopSort) ? rawSort as ShopSort : '-created_at'
  const query = useMemo(() => ({
    page,
    per_page: perPage,
    ...(searchFromUrl ? { search: searchFromUrl } : {}),
    ...(status ? { status } : {}),
    sort,
  }), [page, perPage, searchFromUrl, sort, status])
  const { data, isLoading, isFetching, isError, error, refetch } = useGetShopsQuery(query)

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

  const paginationModel: GridPaginationModel = { page: page - 1, pageSize: perPage }
  const sortModel: GridSortModel = [{
    field: sort.replace('-', ''),
    sort: sort.startsWith('-') ? 'desc' : 'asc',
  }]

  const handlePagination = (model: GridPaginationModel) => {
    updateParams({
      page: model.pageSize !== perPage || model.page === 0 ? undefined : String(model.page + 1),
      per_page: model.pageSize === 20 ? undefined : String(model.pageSize),
    })
  }

  const handleSort = (model: GridSortModel) => {
    const first = model[0]
    if (!first?.sort || !['created_at', 'name', 'status'].includes(first.field)) {
      updateParams({ sort: '-created_at', page: undefined })
      return
    }
    updateParams({
      sort: `${first.sort === 'desc' ? '-' : ''}${first.field}`,
      page: undefined,
    })
  }

  const clearFilters = () => {
    setSearchParams(new URLSearchParams())
  }

  if (isError && isHttpError(error, 403)) return <Navigate to="/errors/403" replace />
  if (isError && isHttpError(error, 404)) return <Navigate to="/errors/404" replace />

  return (
    <PageContainer>
      <PageHeader
        title="Shops"
        description="Manage all MyanmarBiz tenant shops."
        breadcrumbs={[{ label: 'Home', to: '/dashboard' }, { label: 'Shops' }]}
        action={mayCreate
          ? <Button variant="contained" startIcon={<AddOutlinedIcon />} onClick={() => navigate('/shops/create')}>Create shop</Button>
          : undefined}
      />
      {isError && data && <ErrorAlert message="Unable to refresh shops. Showing the most recently loaded results." onRetry={() => void refetch()} />}
      <ShopFilters
        key={searchFromUrl}
        search={searchFromUrl}
        status={status}
        onSearchChange={commitSearch}
        onStatusChange={(value) => updateParams({ status: value || undefined, page: undefined })}
      />
      {isError && !data
        ? <ErrorState title="Shops unavailable" message="Unable to load shops." onRetry={() => void refetch()} />
        : data?.shops.length === 0 && !isFetching
          ? (
            <EmptyState
              title={searchFromUrl || status ? 'No shops match your search or filters.' : 'No shops found'}
              description={searchFromUrl || status ? 'Try adjusting your search or clear the filters.' : 'Create the first tenant shop to get started.'}
              action={searchFromUrl || status
                ? <Button onClick={clearFilters}>Clear filters</Button>
                : mayCreate ? <Button variant="contained" onClick={() => navigate('/shops/create')}>Create shop</Button> : undefined}
            />
          )
          : (
            <Stack spacing={1}>
              {isFetching && !isLoading && <Alert severity="info" sx={{ py: 0 }}>Updating shop results…</Alert>}
              <ShopTable
                rows={data?.shops ?? []}
                loading={isLoading || isFetching}
                rowCount={data?.pagination.total ?? 0}
                paginationModel={paginationModel}
                sortModel={sortModel}
                onPaginationModelChange={handlePagination}
                onSortModelChange={handleSort}
                onView={(shop) => navigate(`/shops/${shop.id}`)}
              />
            </Stack>
          )}
    </PageContainer>
  )
}
