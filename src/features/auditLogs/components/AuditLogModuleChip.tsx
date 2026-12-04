import { Chip } from '@mui/material'
import { humanizeAuditValue } from '../auditLogUtils'

export function AuditLogModuleChip({ module }: { module: string }) {
  return <Chip size="small" color="default" label={humanizeAuditValue(module)} />
}
