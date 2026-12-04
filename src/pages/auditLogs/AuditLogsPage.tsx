import { useMemo, useState } from 'react'
import { Alert, Stack } from '@mui/material'
import type { GridPaginationModel } from '@mui/x-data-grid'
import { Navigate, useSearchParams } from 'react-router-dom'
import { PageContainer } from '../../components/common/PageContainer'
import { PageHeader } from '../../components/common/PageHeader'
import { EmptyState } from '../../components/common/EmptyState'
import { ErrorState } from '../../components/feedback/ErrorState'
import { LoadingState } from '../../components/feedback/LoadingState'
import { useAppSelector } from '../../app/hooks'
import { useGetAuditLogsQuery } from '../../features/auditLogs/auditLogApi'
import { AuditLogFilters, type AuditLogFilterValues } from '../../features/auditLogs/components/AuditLogFilters'
import { AuditLogTable } from '../../features/auditLogs/components/AuditLogTable'
import { AuditLogToolbar } from '../../features/auditLogs/components/AuditLogToolbar'
import { AuditLogDetailDrawer } from '../../features/auditLogs/components/AuditLogDetailDrawer'
import { auditLogPageSizes } from '../../features/auditLogs/auditLogConstants'
import { canViewAuditLogs } from '../../features/auditLogs/auditLogSelectors'
import { getAuditLogErrorMessage, getAuditLogErrorStatus } from '../../features/auditLogs/auditLogErrors'
import { isValidAuditDateRange } from '../../features/auditLogs/auditLogUtils'
import type { AuditLog, AuditLogListParams } from '../../features/auditLogs/auditLogTypes'

function readPositiveInt(value: string | null, fallback: number): number {
  const parsed = Number(value)
  return Number.isSafeInteger(parsed) && parsed > 0 ? parsed : fallback
}

function readFilters(params: URLSearchParams): AuditLogFilterValues {
  const from = params.get('from') ?? ''
  const to = params.get('to') ?? ''
  const userId = readPositiveInt(params.get('user_id'), 0)
  const dateRangeValid = isValidAuditDateRange(from, to)
  return {
    ...(params.get('action') ? { action: params.get('action') as string } : {}),
    ...(params.get('module') ? { module: params.get('module') as string } : {}),
    ...(userId ? { user_id: userId } : {}),
    ...(dateRangeValid && from ? { from } : {}),
    ...(dateRangeValid && to ? { to } : {}),
  }
}

export function AuditLogsPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [selectedLog, setSelectedLog] = useState<AuditLog | null>(null)
  const state = useAppSelector((current) => current)
  const permissions = state.permissions.permissions
  const allowed = canViewAuditLogs(state)
  const searchQuery = searchParams.toString()
  const filterValues = useMemo(() => readFilters(new URLSearchParams(searchQuery)), [searchQuery])
  const page = readPositiveInt(searchParams.get('page'), 1)
  const requestedSize = readPositiveInt(searchParams.get('per_page'), 20)
  const perPage = auditLogPageSizes.includes(requestedSize) ? requestedSize : 20
  const query = useMemo<AuditLogListParams>(() => ({
    page,
    per_page: perPage,
    ...filterValues,
  }), [page, perPage, filterValues])
  const { data, isLoading, isFetching, isError, error, refetch } = useGetAuditLogsQuery(query, { skip: !allowed })
  const errorStatus = getAuditLogErrorStatus(error)

  const changeFilters = (filters: AuditLogFilterValues) => {
    const next = new URLSearchParams()
    if (filters.action) next.set('action', filters.action)
    if (filters.module) next.set('module', filters.module)
    if (filters.user_id) next.set('user_id', String(filters.user_id))
    if (filters.from) next.set('from', filters.from)
    if (filters.to) next.set('to', filters.to)
    if (perPage !== 20) next.set('per_page', String(perPage))
    setSearchParams(next)
  }

  const handlePagination = (model: GridPaginationModel) => {
    const next = new URLSearchParams(searchParams)
    if (model.page === 0) next.delete('page')
    else next.set('page', String(model.page + 1))
    if (model.pageSize === 20) next.delete('per_page')
    else next.set('per_page', String(model.pageSize))
    setSearchParams(next)
  }

  if (permissions !== null && !allowed) return <Navigate to="/errors/403" replace />
  if (errorStatus === 401) return <Navigate to="/login" replace />
  if (errorStatus === 403) return <Navigate to="/errors/403" replace />

  return (
    <PageContainer>
      <PageHeader
        title="Audit Logs"
        description="Monitor administrative activities and review important platform events."
        breadcrumbs={[{ label: 'Dashboard', to: '/dashboard' }, { label: 'Audit Logs' }]}
      />
      <Alert severity="warning" sx={{ mb: 2 }}>
        Audit entries can contain sensitive operational data. Before/after values are masked for common secret fields. Access is read-only and authorized by the platform API.
      </Alert>
      <AuditLogFilters
        key={`${filterValues.action ?? ''}:${filterValues.module ?? ''}:${filterValues.user_id ?? ''}:${filterValues.from ?? ''}:${filterValues.to ?? ''}`}
        values={filterValues}
        onApply={changeFilters}
        onReset={() => changeFilters({})}
      />
      <AuditLogToolbar />
      {isError && data && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {getAuditLogErrorMessage(error)} Showing the last loaded records.
        </Alert>
      )}
      {isLoading
        ? <LoadingState label="Loading audit logs" />
        : isError && !data
          ? <ErrorState title="Audit logs unavailable" message={getAuditLogErrorMessage(error)} onRetry={() => void refetch()} />
          : data?.logs.length === 0
            ? <EmptyState title="No audit activities found" description="No events match the selected filters." />
            : (
              <Stack spacing={1}>
                {isFetching && <Alert severity="info" sx={{ py: 0 }}>Updating audit log results…</Alert>}
                <AuditLogTable
                  rows={data?.logs ?? []}
                  loading={isFetching}
                  rowCount={data?.pagination.total ?? 0}
                  paginationModel={{ page: page - 1, pageSize: perPage }}
                  onPaginationModelChange={handlePagination}
                  onView={setSelectedLog}
                />
              </Stack>
            )}
      <AuditLogDetailDrawer log={selectedLog} onClose={() => setSelectedLog(null)} />
    </PageContainer>
  )
}
