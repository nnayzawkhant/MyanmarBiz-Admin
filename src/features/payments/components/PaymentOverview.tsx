import { Grid, Stack, Typography } from '@mui/material'
import { SectionCard } from '../../../components/common/SectionCard'
import { formatDateTime } from '../../../utils/formatters'
import { formatPaymentAmount } from '../paymentFormatters'
import type { SubscriptionPayment } from '../paymentTypes'
import { PaymentMethodChip } from './PaymentMethodChip'
import { PaymentStatusChip } from './PaymentStatusChip'

function Info({ label, children }: { label: string; children: React.ReactNode }) {
  return <Stack spacing={0.5}><Typography variant="caption" color="text.secondary">{label}</Typography>{children}</Stack>
}

export function PaymentOverview({ payment }: { payment: SubscriptionPayment }) {
  return (
    <SectionCard title="Payment overview" subtitle="Details returned by the platform subscription payment API">
      <Grid container spacing={2.5}>
        <Grid size={{ xs: 12, sm: 6, md: 4 }}><Info label="Payment reference"><Typography fontWeight={650}>{payment.reference || '—'}</Typography></Info></Grid>
        <Grid size={{ xs: 12, sm: 6, md: 4 }}><Info label="Payment ID"><Typography>#{payment.id}</Typography></Info></Grid>
        <Grid size={{ xs: 12, sm: 6, md: 4 }}><Info label="Amount"><Typography fontWeight={650}>{formatPaymentAmount(payment.amount, payment.currency)}</Typography></Info></Grid>
        <Grid size={{ xs: 12, sm: 6, md: 4 }}><Info label="Currency"><Typography>{payment.currency}</Typography></Info></Grid>
        <Grid size={{ xs: 12, sm: 6, md: 4 }}><Info label="Payment method"><PaymentMethodChip method={payment.method} /></Info></Grid>
        <Grid size={{ xs: 12, sm: 6, md: 4 }}><Info label="Status"><PaymentStatusChip status={payment.status} /></Info></Grid>
        <Grid size={{ xs: 12, sm: 6, md: 4 }}><Info label="Payment date"><Typography>{formatDateTime(payment.paid_at)}</Typography></Info></Grid>
        <Grid size={{ xs: 12, sm: 6, md: 4 }}><Info label="Created at"><Typography>{formatDateTime(payment.created_at)}</Typography></Info></Grid>
      </Grid>
    </SectionCard>
  )
}
