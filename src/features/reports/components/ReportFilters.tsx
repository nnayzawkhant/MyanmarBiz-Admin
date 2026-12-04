import { useState } from 'react'
import { Alert, Button, MenuItem, Stack, TextField } from '@mui/material'
import { reportPresets } from '../reportConstants'
import { getReportDateRange, getReportPreset, isValidDateRange } from '../reportUtils'
import type { ReportDateRange, ReportPreset } from '../reportTypes'

export function ReportFilters({
  value,
  onApply,
}: {
  value: ReportDateRange
  onApply: (range: ReportDateRange) => void
}) {
  const [preset, setPreset] = useState<ReportPreset>(() => getReportPreset(value))
  const [from, setFrom] = useState(value.from)
  const [to, setTo] = useState(value.to)
  const [validationError, setValidationError] = useState('')

  const selectPreset = (next: ReportPreset) => {
    setPreset(next)
    setValidationError('')
    if (next !== 'custom') {
      const range = getReportDateRange(next)
      setFrom(range.from)
      setTo(range.to)
      onApply(range)
    }
  }

  const applyCustomRange = () => {
    const range = { from, to }
    if (!isValidDateRange(range)) {
      setValidationError('Enter valid dates, and make sure the end date is not before the start date.')
      return
    }
    setValidationError('')
    onApply(range)
  }

  return (
    <Stack spacing={1.5} sx={{ mb: 2.5 }}>
      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} alignItems={{ sm: 'center' }}>
        <TextField
          select
          size="small"
          label="Date range"
          value={preset}
          onChange={(event) => selectPreset(event.target.value as ReportPreset)}
          sx={{ minWidth: { sm: 210 } }}
        >
          {reportPresets.map((option) => (
            <MenuItem key={option.value} value={option.value}>{option.label}</MenuItem>
          ))}
        </TextField>
        {preset === 'custom' && (
          <>
            <TextField
              type="date"
              size="small"
              label="Start date"
              value={from}
              onChange={(event) => setFrom(event.target.value)}
              slotProps={{ inputLabel: { shrink: true } }}
            />
            <TextField
              type="date"
              size="small"
              label="End date"
              value={to}
              onChange={(event) => setTo(event.target.value)}
              slotProps={{ inputLabel: { shrink: true } }}
            />
            <Button variant="contained" onClick={applyCustomRange}>Apply</Button>
          </>
        )}
      </Stack>
      {validationError && <Alert severity="error">{validationError}</Alert>}
      <Alert severity="info">
        Dates are sent as date-only values in the API’s `from` and `to` parameters. The backend applies its configured timezone.
      </Alert>
    </Stack>
  )
}
