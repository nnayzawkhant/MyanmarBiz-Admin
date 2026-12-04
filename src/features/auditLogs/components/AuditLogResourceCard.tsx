import { Stack, Typography } from '@mui/material'
import { SectionCard } from '../../../components/common/SectionCard'
import type { AuditLog } from '../auditLogTypes'

export function AuditLogResourceCard({ log }: { log: AuditLog }) {
  return (
    <SectionCard title="Affected resource">
      <Stack spacing={0.75}>
        <Typography variant="body2"><strong>Type:</strong> {log.entity_type ?? '—'}</Typography>
        <Typography variant="body2"><strong>ID:</strong> {log.entity_id ?? '—'}</Typography>
        <Typography variant="body2"><strong>Shop:</strong> {log.shop ? `${log.shop.name} (#${log.shop.id})` : '—'}</Typography>
      </Stack>
    </SectionCard>
  )
}
