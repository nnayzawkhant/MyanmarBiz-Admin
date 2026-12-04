import { Stack, Typography } from '@mui/material'
import { SectionCard } from '../../../components/common/SectionCard'
import type { AuditLog } from '../auditLogTypes'

export function AuditLogMetadata({ log }: { log: AuditLog }) {
  return (
    <SectionCard title="Request metadata">
      <Stack spacing={0.75}>
        <Typography variant="body2"><strong>IP address:</strong> {log.ip_address ?? '—'}</Typography>
        <Typography variant="body2" component="div">
          <strong>User agent:</strong>
          <Typography component="pre" variant="body2" sx={{ whiteSpace: 'pre-wrap', overflowWrap: 'anywhere', fontFamily: 'inherit', mt: 0.5 }}>
            {log.user_agent ?? '—'}
          </Typography>
        </Typography>
        <Typography variant="caption" color="text.secondary">
          Request method, path, correlation ID, and result status are not recorded in this API response.
        </Typography>
      </Stack>
    </SectionCard>
  )
}
