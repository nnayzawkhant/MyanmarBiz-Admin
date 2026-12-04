import { MenuItem, Stack, TextField } from '@mui/material'
import type { SubscriptionPaymentStatus } from '../paymentTypes'

const statuses: Array<{ value: SubscriptionPaymentStatus | ''; label: string }> = [
  { value: '', label: 'All statuses' },
  { value: 'pending', label: 'Pending review' },
  { value: 'paid', label: 'Paid' },
  { value: 'failed', label: 'Failed' },
  { value: 'cancelled', label: 'Cancelled' },
]

export function PaymentFilters({
  status,
  onStatusChange,
}: {
  status: SubscriptionPaymentStatus | ''
  onStatusChange: (status: SubscriptionPaymentStatus | '') => void
}) {
  return (
    <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} sx={{ mb: 2 }}>
      <TextField
        select
        size="small"
        label="Payment status"
        value={status}
        onChange={(event) => onStatusChange(event.target.value as SubscriptionPaymentStatus | '')}
        sx={{ minWidth: { sm: 220 } }}
      >
        {statuses.map((option) => (
          <MenuItem key={option.value || 'all'} value={option.value}>{option.label}</MenuItem>
        ))}
      </TextField>
    </Stack>
  )
}
