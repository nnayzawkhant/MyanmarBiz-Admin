import { useEffect, useState } from 'react'
import { Button, MenuItem, Stack, TextField } from '@mui/material'
import ClearOutlinedIcon from '@mui/icons-material/ClearOutlined'
import type { UserStatus } from '../userTypes'

interface UserFiltersProps {
  search: string
  status: UserStatus | ''
  onSearchChange: (value: string) => void
  onStatusChange: (value: UserStatus | '') => void
  onClear: () => void
}

export function UserFilters({ search, status, onSearchChange, onStatusChange, onClear }: UserFiltersProps) {
  const [value, setValue] = useState(search)

  useEffect(() => {
    const timer = window.setTimeout(() => {
      if (value !== search) onSearchChange(value)
    }, 400)
    return () => window.clearTimeout(timer)
  }, [onSearchChange, search, value])

  return (
    <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} mb={2.5}>
      <TextField
        label="Search users"
        value={value}
        onChange={(event) => setValue(event.target.value)}
        size="small"
        fullWidth
        inputProps={{ 'aria-label': 'Search platform users by name, email or phone' }}
      />
      <TextField
        select
        label="Status"
        value={status}
        onChange={(event) => onStatusChange(event.target.value as UserStatus | '')}
        size="small"
        sx={{ minWidth: { sm: 180 } }}
      >
        <MenuItem value="">All statuses</MenuItem>
        <MenuItem value="active">Active</MenuItem>
        <MenuItem value="pending">Pending</MenuItem>
        <MenuItem value="suspended">Suspended</MenuItem>
        <MenuItem value="disabled">Disabled</MenuItem>
      </TextField>
      <Button startIcon={<ClearOutlinedIcon />} onClick={onClear} sx={{ whiteSpace: 'nowrap' }}>Clear filters</Button>
    </Stack>
  )
}
