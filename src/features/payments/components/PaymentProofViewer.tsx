import { Alert } from '@mui/material'
import { SectionCard } from '../../../components/common/SectionCard'

export function PaymentProofViewer() {
  return (
    <SectionCard title="Payment proof">
      <Alert severity="info">
        No proof is exposed by the platform subscription payment API. The admin does not request or display an unverified file URL.
      </Alert>
    </SectionCard>
  )
}
