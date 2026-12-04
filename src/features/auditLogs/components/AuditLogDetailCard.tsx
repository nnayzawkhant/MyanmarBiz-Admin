import { Stack, Typography } from '@mui/material'
import { SectionCard } from '../../../components/common/SectionCard'
import { formatDateTime } from '../../../utils/formatters'
import type { AuditLog } from '../auditLogTypes'
import { AuditLogActionChip } from './AuditLogActionChip'
import { AuditLogModuleChip } from './AuditLogModuleChip'

export function AuditLogDetailCard({ log }: { log: AuditLog }) {
  return (
    <SectionCard title="Event information">
      <Stack spacing={1}>
        <Typography variant="body2"><strong>Event ID:</strong> {log.id}</Typography>
        <Stack direction="row" spacing={1} alignItems="center"><Typography variant="body2" fontWeight={650}>Action:</Typography><AuditLogActionChip action={log.action} /></Stack>
        <Stack direction="row" spacing={1} alignItems="center"><Typography variant="body2" fontWeight={650}>Module:</Typography><AuditLogModuleChip module={log.module} /></Stack>
        <Typography variant="body2"><strong>Timestamp:</strong> {formatDateTime(log.timestamp)}</Typography>
        <Typography variant="body2"><strong>Description:</strong> Not provided</Typography>
        <Typography variant="caption" color="text.secondary">
          A separate description and result field are not provided by the audit API.
        </Typography>
      </Stack>
    </SectionCard>
  )
}
