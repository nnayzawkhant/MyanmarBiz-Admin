import { MenuItem, Stack, TextField } from '@mui/material'
import type { DomainSort, DomainStatus } from '../domainTypes'

interface DomainFiltersProps {
  status: DomainStatus | ''
  sort: DomainSort
  onStatusChange: (value: DomainStatus | '') => void
  onSortChange: (value: DomainSort) => void
}

export function DomainFilters({ status, sort, onStatusChange, onSortChange }: DomainFiltersProps) {
  return (
    <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} mb={2.5}>
      <TextField
        select
        label="Domain status"
        size="small"
        value={status}
        onChange={(event) => onStatusChange(event.target.value as DomainStatus | '')}
        sx={{ minWidth: { sm: 220 } }}
      >
        <MenuItem value="">All statuses</MenuItem>
        <MenuItem value="pending">Pending</MenuItem>
        <MenuItem value="verification_required">Verification required</MenuItem>
        <MenuItem value="verified">Verified</MenuItem>
        <MenuItem value="active">Active</MenuItem>
        <MenuItem value="rejected">Rejected</MenuItem>
        <MenuItem value="suspended">Suspended</MenuItem>
      </TextField>
      <TextField
        select
        label="Sort"
        size="small"
        value={sort}
        onChange={(event) => onSortChange(event.target.value as DomainSort)}
        sx={{ minWidth: { sm: 220 } }}
      >
        <MenuItem value="-created_at">Newest first</MenuItem>
        <MenuItem value="created_at">Oldest first</MenuItem>
        <MenuItem value="domain">Domain A–Z</MenuItem>
        <MenuItem value="-domain">Domain Z–A</MenuItem>
        <MenuItem value="status">Status A–Z</MenuItem>
        <MenuItem value="-status">Status Z–A</MenuItem>
      </TextField>
    </Stack>
  )
}
