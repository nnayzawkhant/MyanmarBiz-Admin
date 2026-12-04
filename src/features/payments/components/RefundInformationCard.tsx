import { Alert } from '@mui/material'
import { SectionCard } from '../../../components/common/SectionCard'

export function RefundInformationCard() {
  return (
    <SectionCard title="Refund information">
      <Alert severity="info">Refund records and refund actions are not supported by the platform payment API.</Alert>
    </SectionCard>
  )
}
