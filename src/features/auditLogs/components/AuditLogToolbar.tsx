import { Alert } from '@mui/material'
import { DataTableToolbar } from '../../../components/tables/DataTableToolbar'

export function AuditLogToolbar() {
  return (
    <>
      <DataTableToolbar
        title="Activity records"
        description="Read-only administrative audit events, newest first."
      />
      <Alert severity="info" sx={{ mb: 2 }}>
        The platform API does not support free-text search, actor lookup, IP/resource/result filters, sorting controls, or export. Use the supported action, module, actor ID, and date filters.
      </Alert>
    </>
  )
}
