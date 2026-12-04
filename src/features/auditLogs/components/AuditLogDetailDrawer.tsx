import { Drawer, IconButton, Stack, Typography, useMediaQuery } from '@mui/material'
import CloseOutlinedIcon from '@mui/icons-material/CloseOutlined'
import { useTheme } from '@mui/material/styles'
import type { AuditLog } from '../auditLogTypes'
import { AuditLogActorCard } from './AuditLogActorCard'
import { AuditLogChanges } from './AuditLogChanges'
import { AuditLogDetailCard } from './AuditLogDetailCard'
import { AuditLogMetadata } from './AuditLogMetadata'
import { AuditLogResourceCard } from './AuditLogResourceCard'
import { AuditLogTimeline } from './AuditLogTimeline'

export function AuditLogDetailDrawer({
  log,
  onClose,
}: {
  log: AuditLog | null
  onClose: () => void
}) {
  const theme = useTheme()
  const fullScreen = useMediaQuery(theme.breakpoints.down('sm'))
  return (
    <Drawer
      anchor="right"
      open={Boolean(log)}
      onClose={onClose}
      PaperProps={{ sx: { width: fullScreen ? '100%' : { sm: 520, md: 650 }, maxWidth: '100%' } }}
    >
      {log && (
        <Stack spacing={2} sx={{ p: { xs: 2, sm: 3 } }}>
          <Stack direction="row" justifyContent="space-between" alignItems="center">
            <Typography variant="h4">Audit event #{log.id}</Typography>
            <IconButton aria-label="Close audit event details" onClick={onClose}><CloseOutlinedIcon /></IconButton>
          </Stack>
          <AuditLogDetailCard log={log} />
          <AuditLogActorCard log={log} />
          <AuditLogResourceCard log={log} />
          <AuditLogMetadata log={log} />
          <AuditLogChanges log={log} />
          <AuditLogTimeline />
        </Stack>
      )}
    </Drawer>
  )
}
