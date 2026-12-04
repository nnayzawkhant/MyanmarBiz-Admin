import { Stack, Typography } from '@mui/material'
import { SectionCard } from '../../../components/common/SectionCard'
import type { SubscriptionPayment } from '../paymentTypes'

export function PaymentShopCard({ payment }: { payment: SubscriptionPayment }) {
  return (
    <SectionCard title="Shop information">
      <Stack spacing={1}>
        <Typography variant="body2"><strong>Shop:</strong> {payment.shop_name}</Typography>
        <Typography variant="body2"><strong>Shop ID:</strong> {payment.shop_id}</Typography>
        <Typography variant="caption" color="text.secondary">
          The platform payment API does not include a shop code, owner, or shop status.
        </Typography>
      </Stack>
    </SectionCard>
  )
}
