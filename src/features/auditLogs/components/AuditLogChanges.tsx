import { useMemo } from 'react'
import { Table, TableBody, TableCell, TableHead, TableRow, Typography } from '@mui/material'
import { SectionCard } from '../../../components/common/SectionCard'
import { formatAuditValue, sanitizeAuditValues } from '../auditLogUtils'
import type { AuditLog } from '../auditLogTypes'

export function AuditLogChanges({ log }: { log: AuditLog }) {
  const oldValues = useMemo(() => sanitizeAuditValues(log.old_values), [log.old_values])
  const newValues = useMemo(() => sanitizeAuditValues(log.new_values), [log.new_values])
  const fields = useMemo(() => [...new Set([
    ...Object.keys(oldValues ?? {}),
    ...Object.keys(newValues ?? {}),
  ])].slice(0, 50), [oldValues, newValues])

  return (
    <SectionCard title="Recorded changes">
      {fields.length === 0
        ? <Typography variant="body2" color="text.secondary">No change details available.</Typography>
        : (
          <Table size="small" aria-label="Before and after audit values">
            <TableHead><TableRow><TableCell>Field</TableCell><TableCell>Previous value</TableCell><TableCell>New value</TableCell></TableRow></TableHead>
            <TableBody>
              {fields.map((field) => (
                <TableRow key={field}>
                  <TableCell sx={{ fontWeight: 650, verticalAlign: 'top' }}>{field}</TableCell>
                  <TableCell sx={{ verticalAlign: 'top', whiteSpace: 'pre-wrap', overflowWrap: 'anywhere' }}>
                    {formatAuditValue(oldValues?.[field])}
                  </TableCell>
                  <TableCell sx={{ verticalAlign: 'top', whiteSpace: 'pre-wrap', overflowWrap: 'anywhere' }}>
                    {formatAuditValue(newValues?.[field])}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
    </SectionCard>
  )
}
