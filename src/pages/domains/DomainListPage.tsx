import { useCallback, useMemo } from 'react'
import { Alert, Stack } from '@mui/material'
import { Navigate, useNavigate, useSearchParams } from 'react-router-dom'
import type { GridPaginationModel } from '@mui/x-data-grid'
import { PageContainer } from '../../components/common/PageContainer'
import { PageHeader } from '../../components/common/PageHeader'
import { EmptyState } from '../../components/common/EmptyState'
import { ErrorState } from '../../components/feedback/ErrorState'
import { ErrorAlert } from '../../components/feedback/ErrorAlert'
import { useAppSelector } from '../../app/hooks'
import { canManageDomain } from '../../features/domains/domainSelectors'
import { useGetDomainsQuery } from '../../features/domains/domainApi'
import { DomainFilters } from '../../features/domains/components/DomainFilters'
import { DomainTable } from '../../features/domains/components/DomainTable'
import { DomainToolbar } from '../../features/domains/components/DomainToolbar'
import type { DomainSort, DomainStatus } from '../../features/domains/domainTypes'

const statuses: DomainStatus[] = ['pending', 'verification_required', 'verified', 'active', 'rejected', 'suspended']
const sorts: DomainSort[] = ['created_at', '-created_at', 'domain', '-domain', 'status', '-status']
const pageSizes = [10, 20, 50, 100]

function readPositiveInt(value: string | null, fallback: number, max = Number.MAX_SAFE_INTEGER): number {
  const parsed = Number(value)
  return Number.isInteger(parsed) && parsed > 0 && parsed <= max ? parsed : fallback
}

function isHttpError(error: unknown, status: number): boolean {
  return typeof error === 'object' && error !== null && 'status' in error && error.status === status
}

export function DomainListPage() {
  const navigate = useNavigate()
  const [searchParams, setSearchParams] = useSearchParams()
  const state = useAppSelector((current) => current)
  const allowed = canManageDomain(state)
  const rawStatus = searchParams.get('status') ?? ''
  const status = statuses.includes(rawStatus as DomainStatus) ? rawStatus as DomainStatus : ''
  const rawSort = searchParams.get('sort') ?? '-created_at'
  const sort = sorts.includes(rawSort as DomainSort) ? rawSort as DomainSort : '-created_at'
  const page = readPositiveInt(searchParams.get('page'), 1)
  const rawSize = readPositiveInt(searchParams.get('per_page'), 20, 100)
  const perPage = pageSizes.includes(rawSize) ? rawSize : 20
  const query = useMemo(() => ({
    page,
    per_page: perPage,
    sort,
    ...(status ? { status } : {}),
  }), [page, perPage, sort, status])
  const { data, isLoading, isFetching, isError, error, refetch } = useGetDomainsQuery(query, { skip: !allowed })

  const updateParams = useCallback((updates: Record<string, string | undefined>) => {
    const next = new URLSearchParams(searchParams)
    for (const [key, value] of Object.entries(updates)) {
      if (value) next.set(key, value)
      else next.delete(key)
    }
    setSearchParams(next)
  }, [searchParams, setSearchParams])

  const handlePagination = (model: GridPaginationModel) => {
    updateParams({
      page: model.pageSize !== perPage || model.page === 0 ? undefined : String(model.page + 1),
      per_page: model.pageSize === 20 ? undefined : String(model.pageSize),
    })
  }

  if (!allowed) return <Navigate to="/errors/403" replace />
  if (isError && isHttpError(error, 403)) return <Navigate to="/errors/403" replace />

  return (
    <PageContainer>
      <PageHeader
        title="Domain Management"
        description="Manage shop domains, ownership approval and activation."
        breadcrumbs={[{ label: 'Dashboard', to: '/dashboard' }, { label: 'Domains' }]}
        action={<DomainToolbar onAdd={() => navigate('/domains/create')} />}
      />
      <Alert severity="info" sx={{ mb: 2 }}>
        The platform API supports status filtering, server sorting, pagination, subdomain provisioning, approval, rejection, activation, and suspension. It does not expose domain search, SSL or DNS metadata, deletion, or verification history.
      </Alert>
      {isError && data && <ErrorAlert message="Unable to refresh domains. Showing the most recently loaded results." onRetry={() => void refetch()} />}
      <DomainFilters
        status={status}
        sort={sort}
        onStatusChange={(value) => updateParams({ status: value || undefined, page: undefined })}
        onSortChange={(value) => updateParams({ sort: value === '-created_at' ? undefined : value, page: undefined })}
      />
      {isError && !data
        ? <ErrorState title="Domains unavailable" message="Unable to load platform domains." onRetry={() => void refetch()} />
        : data?.domains.length === 0 && !isFetching
          ? <EmptyState title="No domains found" description="Provision a platform subdomain or wait for a shop custom domain to be submitted." />
          : (
            <Stack spacing={1}>
              {isFetching && !isLoading && <Alert severity="info" sx={{ py: 0 }}>Updating domain results…</Alert>}
              <DomainTable
                rows={data?.domains ?? []}
                loading={isLoading || isFetching}
                rowCount={data?.pagination.total ?? 0}
                paginationModel={{ page: page - 1, pageSize: perPage }}
                onPaginationModelChange={handlePagination}
                onView={(domain) => navigate(`/domains/${domain.id}`)}
              />
            </Stack>
          )}
    </PageContainer>
  )
}
