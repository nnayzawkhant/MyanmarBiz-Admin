import { Stack, Typography } from '@mui/material'
import { SectionCard } from '../../../components/common/SectionCard'
import type { SubscriptionPayment } from '../paymentTypes'

export function PaymentSubscriptionCard({ payment }: { payment: SubscriptionPayment }) {
  return (
    <SectionCard title="Subscription information">
      <Stack spacing={1}>
        <Typography variant="body2"><strong>Plan:</strong> {payment.plan}</Typography>
        <Typography variant="body2"><strong>Subscription ID:</strong> {payment.subscription_id}</Typography>
        <Typography variant="caption" color="text.secondary">
          Billing cycle, subscription status, period, and subscription reference are not included in this payment response.
        </Typography>
      </Stack>
    </SectionCard>
  )
}
