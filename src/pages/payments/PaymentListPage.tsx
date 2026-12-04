import { useCallback, useMemo } from 'react'
import { Alert, Stack } from '@mui/material'
import { Navigate, useSearchParams, useNavigate } from 'react-router-dom'
import type { GridPaginationModel } from '@mui/x-data-grid'
import { PageContainer } from '../../components/common/PageContainer'
import { PageHeader } from '../../components/common/PageHeader'
import { EmptyState } from '../../components/common/EmptyState'
import { ErrorAlert } from '../../components/feedback/ErrorAlert'
import { ErrorState } from '../../components/feedback/ErrorState'
import { useAppSelector } from '../../app/hooks'
import { useGetSubscriptionPaymentsQuery } from '../../features/payments/paymentApi'
import { canManagePlatformPayments } from '../../features/payments/paymentSelectors'
import { getPaymentErrorStatus } from '../../features/payments/paymentErrors'
import { PaymentFilters } from '../../features/payments/components/PaymentFilters'
import { PaymentTable } from '../../features/payments/components/PaymentTable'
import type { SubscriptionPaymentStatus } from '../../features/payments/paymentTypes'

const statuses: SubscriptionPaymentStatus[] = ['pending', 'paid', 'failed', 'cancelled']
const pageSizes = [10, 20, 50, 100]

function readPositiveInt(value: string | null, fallback: number, max = Number.MAX_SAFE_INTEGER): number {
  const parsed = Number(value)
  return Number.isInteger(parsed) && parsed > 0 && parsed <= max ? parsed : fallback
}

export function PaymentListPage() {
  const navigate = useNavigate()
  const [searchParams, setSearchParams] = useSearchParams()
  const state = useAppSelector((current) => current)
  const allowed = canManagePlatformPayments(state)
  const rawStatus = searchParams.get('status') ?? ''
  const status = statuses.includes(rawStatus as SubscriptionPaymentStatus) ? rawStatus as SubscriptionPaymentStatus : ''
  const page = readPositiveInt(searchParams.get('page'), 1)
  const rawSize = readPositiveInt(searchParams.get('per_page'), 20, 100)
  const perPage = pageSizes.includes(rawSize) ? rawSize : 20
  const query = useMemo(() => ({
    page,
    per_page: perPage,
    ...(status ? { status } : {}),
  }), [page, perPage, status])
  const { data, isLoading, isFetching, isError, error, refetch } = useGetSubscriptionPaymentsQuery(query, { skip: !allowed })
  const errorStatus = getPaymentErrorStatus(error)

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

  if (!allowed || errorStatus === 403) return <Navigate to="/errors/403" replace />
  if (errorStatus === 401) return <Navigate to="/login" replace />

  return (
    <PageContainer>
      <PageHeader
        title="Payment Management"
        description="Review subscription payments and manage payment records."
        breadcrumbs={[{ label: 'Dashboard', to: '/dashboard' }, { label: 'Payments' }]}
      />
      <Alert severity="info" sx={{ mb: 2 }}>
        This API supports status filtering and pagination only. Search, summary metrics, sorting, proof review, payment history, refunds, and export are not provided for platform subscription payments.
      </Alert>
      {isError && data && <ErrorAlert message="Unable to refresh payment records. Showing the most recently loaded results." onRetry={() => void refetch()} />}
      <PaymentFilters
        status={status}
        onStatusChange={(value) => updateParams({ status: value || undefined, page: undefined })}
      />
      {isError && !data
        ? <ErrorState title="Payments unavailable" message="Unable to load subscription payment records." onRetry={() => void refetch()} />
        : data?.payments.length === 0 && !isFetching
          ? <EmptyState title="No subscription payments found" description="No subscription payments match the selected status." />
          : (
            <Stack spacing={1}>
              {isFetching && !isLoading && <Alert severity="info" sx={{ py: 0 }}>Updating payment results…</Alert>}
              <PaymentTable
                rows={data?.payments ?? []}
                loading={isLoading || isFetching}
                rowCount={data?.pagination.total ?? 0}
                paginationModel={{ page: page - 1, pageSize: perPage }}
                onPaginationModelChange={handlePagination}
                onView={(payment) => navigate(`/payments/${payment.id}`)}
              />
            </Stack>
          )}
    </PageContainer>
  )
}
