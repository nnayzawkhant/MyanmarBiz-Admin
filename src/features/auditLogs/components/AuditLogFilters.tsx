import { useState } from 'react'
import { Alert, Button, Stack, TextField } from '@mui/material'
import { isValidAuditDateRange } from '../auditLogUtils'
import type { AuditLogListParams } from '../auditLogTypes'

export type AuditLogFilterValues = Pick<AuditLogListParams, 'action' | 'module' | 'user_id' | 'from' | 'to'>

export function AuditLogFilters({
  values,
  onApply,
  onReset,
}: {
  values: AuditLogFilterValues
  onApply: (values: AuditLogFilterValues) => void
  onReset: () => void
}) {
  const [action, setAction] = useState(values.action ?? '')
  const [module, setModule] = useState(values.module ?? '')
  const [actorId, setActorId] = useState(values.user_id ? String(values.user_id) : '')
  const [from, setFrom] = useState(values.from ?? '')
  const [to, setTo] = useState(values.to ?? '')
  const [error, setError] = useState('')

  const apply = () => {
    if (!isValidAuditDateRange(from, to)) {
      setError('Enter valid dates, and make sure the start date is not later than the end date.')
      return
    }
    if (actorId && (!/^\d+$/.test(actorId) || Number(actorId) < 1)) {
      setError('Actor ID must be a positive number.')
      return
    }
    setError('')
    onApply({
      ...(action.trim() ? { action: action.trim() } : {}),
      ...(module.trim() ? { module: module.trim() } : {}),
      ...(actorId ? { user_id: Number(actorId) } : {}),
      ...(from ? { from } : {}),
      ...(to ? { to } : {}),
    })
  }

  const reset = () => {
    setAction('')
    setModule('')
    setActorId('')
    setFrom('')
    setTo('')
    setError('')
    onReset()
  }

  return (
    <Stack spacing={1.5} sx={{ mb: 2 }}>
      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.25} flexWrap="wrap">
        <TextField size="small" label="Action" value={action} onChange={(event) => setAction(event.target.value)} inputProps={{ maxLength: 120 }} />
        <TextField size="small" label="Module" value={module} onChange={(event) => setModule(event.target.value)} inputProps={{ maxLength: 80 }} />
        <TextField
          size="small"
          label="Actor user ID"
          value={actorId}
          onChange={(event) => setActorId(event.target.value)}
          inputProps={{ inputMode: 'numeric' }}
        />
        <TextField
          size="small"
          type="date"
          label="From"
          value={from}
          onChange={(event) => setFrom(event.target.value)}
          slotProps={{ inputLabel: { shrink: true } }}
        />
        <TextField
          size="small"
          type="date"
          label="To"
          value={to}
          onChange={(event) => setTo(event.target.value)}
          slotProps={{ inputLabel: { shrink: true } }}
        />
        <Button variant="contained" onClick={apply}>Apply filters</Button>
        <Button color="inherit" onClick={reset}>Reset filters</Button>
      </Stack>
      {error && <Alert severity="error">{error}</Alert>}
    </Stack>
  )
}
