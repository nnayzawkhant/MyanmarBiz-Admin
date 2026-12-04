import { Navigate, useNavigate, useParams } from 'react-router-dom'
import { Alert, Button, Stack } from '@mui/material'
import ArrowBackOutlinedIcon from '@mui/icons-material/ArrowBackOutlined'
import { PageContainer } from '../../components/common/PageContainer'
import { PageHeader } from '../../components/common/PageHeader'
import { ErrorState } from '../../components/feedback/ErrorState'
import { LoadingState } from '../../components/feedback/LoadingState'
import { useAppSelector } from '../../app/hooks'
import { useGetSubscriptionPaymentQuery } from '../../features/payments/paymentApi'
import { canManagePlatformPayments } from '../../features/payments/paymentSelectors'
import { getPaymentErrorStatus } from '../../features/payments/paymentErrors'
import { PaymentActionMenu } from '../../features/payments/components/PaymentActionMenu'
import { PaymentHistory } from '../../features/payments/components/PaymentHistory'
import { PaymentOverview } from '../../features/payments/components/PaymentOverview'
import { PaymentProofViewer } from '../../features/payments/components/PaymentProofViewer'
import { PaymentShopCard } from '../../features/payments/components/PaymentShopCard'
import { PaymentSubscriptionCard } from '../../features/payments/components/PaymentSubscriptionCard'
import { RefundInformationCard } from '../../features/payments/components/RefundInformationCard'

export function PaymentDetailPage() {
  const navigate = useNavigate()
  const { paymentId } = useParams()
  const state = useAppSelector((current) => current)
  const allowed = canManagePlatformPayments(state)
  const id = Number(paymentId)
  const validId = Number.isSafeInteger(id) && id > 0
  const { data: payment, isLoading, isError, error, refetch } = useGetSubscriptionPaymentQuery(id, {
    skip: !allowed || !validId,
  })
  const errorStatus = getPaymentErrorStatus(error)

  if (!allowed || errorStatus === 403) return <Navigate to="/errors/403" replace />
  if (errorStatus === 401) return <Navigate to="/login" replace />

  if (!validId) {
    return (
      <PageContainer>
        <ErrorState title="Payment not found" message="The payment ID is invalid." />
      </PageContainer>
    )
  }

  if (isLoading) {
    return <PageContainer><LoadingState label="Loading subscription payment" /></PageContainer>
  }

  if (isError || !payment) {
    return (
      <PageContainer>
        <ErrorState
          title={errorStatus === 404 ? 'Payment not found' : 'Payment unavailable'}
          message={errorStatus === 404 ? 'The payment could not be found.' : 'Unable to load payment details.'}
          onRetry={() => void refetch()}
        />
      </PageContainer>
    )
  }

  return (
    <PageContainer>
      <PageHeader
        title={`Payment #${payment.id}`}
        description="Subscription payment details and supported review actions."
        breadcrumbs={[{ label: 'Dashboard', to: '/dashboard' }, { label: 'Payments', to: '/payments' }, { label: `Payment #${payment.id}` }]}
        action={payment.status === 'pending' || payment.status === 'paid' ? <PaymentActionMenu payment={payment} showView={false} /> : undefined}
      />
      <Alert severity="info" sx={{ mb: 2 }}>
        The platform API has no dedicated payment-detail endpoint. This record was located by scanning paginated results; older records may take longer to load.
      </Alert>
      <Stack spacing={2.5}>
        <PaymentOverview payment={payment} />
        <Stack direction={{ xs: 'column', md: 'row' }} spacing={2.5} alignItems="stretch">
          <Stack spacing={2.5} sx={{ flex: 1, minWidth: 0 }}>
            <PaymentShopCard payment={payment} />
            <PaymentSubscriptionCard payment={payment} />
          </Stack>
          <Stack spacing={2.5} sx={{ flex: 1.4, minWidth: 0 }}>
            <PaymentProofViewer />
            <PaymentHistory />
            <RefundInformationCard />
          </Stack>
        </Stack>
        <Button
          startIcon={<ArrowBackOutlinedIcon />}
          variant="text"
          onClick={() => navigate('/payments')}
          sx={{ alignSelf: 'flex-start' }}
        >
          Back to payments
        </Button>
      </Stack>
    </PageContainer>
  )
}
