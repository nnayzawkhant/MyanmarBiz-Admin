import { Alert } from '@mui/material'
import { SectionCard } from '../../../components/common/SectionCard'

export function SslStatusCard() {
  return (
    <SectionCard title="SSL certificate" subtitle="Certificate state is managed by backend infrastructure">
      <Alert severity="info">SSL status, issue/expiry dates, and last-check time are not included in the platform domain API.</Alert>
    </SectionCard>
  )
}
