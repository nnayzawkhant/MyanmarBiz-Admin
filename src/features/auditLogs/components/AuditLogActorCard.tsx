import { Stack, Typography } from '@mui/material'
import { SectionCard } from '../../../components/common/SectionCard'
import type { AuditLog } from '../auditLogTypes'

export function AuditLogActorCard({ log }: { log: AuditLog }) {
  return (
    <SectionCard title="Actor">
      {log.user
        ? (
          <Stack spacing={0.75}>
            <Typography variant="body2"><strong>Name:</strong> {log.user.name}</Typography>
            <Typography variant="body2"><strong>User ID:</strong> {log.user.id}</Typography>
            <Typography variant="body2"><strong>Email:</strong> {log.user.email}</Typography>
          </Stack>
        )
        : <Typography variant="body2" color="text.secondary">No actor information was recorded. The user may have been deleted.</Typography>}
    </SectionCard>
  )
}
