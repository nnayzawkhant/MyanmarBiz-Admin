import { Alert } from '@mui/material'
import { SectionCard } from '../../../components/common/SectionCard'

export function PaymentHistory() {
  return (
    <SectionCard title="Payment history">
      <Alert severity="info">A payment history endpoint is not available in the platform API.</Alert>
    </SectionCard>
  )
}
