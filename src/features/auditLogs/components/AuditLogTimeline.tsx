import { Alert } from '@mui/material'
import { SectionCard } from '../../../components/common/SectionCard'

export function AuditLogTimeline() {
  return (
    <SectionCard title="Related activity">
      <Alert severity="info">The backend does not expose a related-event timeline.</Alert>
    </SectionCard>
  )
}
