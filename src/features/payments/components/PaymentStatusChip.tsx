import { Chip } from '@mui/material'
import type { SubscriptionPaymentStatus } from '../paymentTypes'
import { useLanguage } from '../../../localization/useLanguage'
import { translate } from '../../../localization/translations'

const statusPresentation: Record<SubscriptionPaymentStatus, { label: string; color: 'warning' | 'success' | 'error' | 'default' }> = {
  pending: { label: 'Pending review', color: 'warning' },
  paid: { label: 'Paid', color: 'success' },
  failed: { label: 'Failed', color: 'error' },
  cancelled: { label: 'Cancelled', color: 'default' },
}

export function PaymentStatusChip({ status }: { status: SubscriptionPaymentStatus }) {
  const { language } = useLanguage()
  const presentation = statusPresentation[status]
  return <Chip size="small" variant="outlined" color={presentation.color} label={translate(presentation.label, language)} />
}
