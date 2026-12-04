import { Chip } from '@mui/material'
import { humanizeAuditValue } from '../auditLogUtils'

export function AuditLogActionChip({ action }: { action: string }) {
  return <Chip size="small" variant="outlined" label={humanizeAuditValue(action)} />
}
