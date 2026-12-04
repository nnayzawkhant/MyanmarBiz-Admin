import { MenuItem, Stack, TextField } from '@mui/material'
import { SearchInput } from '../../../components/tables/SearchInput'
import type { ShopStatus } from '../shopTypes'
import { useEffect, useState } from 'react'

const statuses: Array<{ value: ShopStatus | ''; label: string }> = [
  { value: '', label: 'All statuses' },
  { value: 'pending', label: 'Pending' },
  { value: 'active', label: 'Active' },
  { value: 'suspended', label: 'Suspended' },
  { value: 'inactive', label: 'Inactive' },
]

interface ShopFiltersProps {
  search: string
  status: ShopStatus | ''
  onSearchChange: (value: string) => void
  onStatusChange: (value: ShopStatus | '') => void
}

export function ShopFilters({ search, status, onSearchChange, onStatusChange }: ShopFiltersProps) {
  const [draft, setDraft] = useState(search)

  useEffect(() => {
    if (draft === search) return
    const timer = window.setTimeout(() => onSearchChange(draft), 400)
    return () => window.clearTimeout(timer)
  }, [draft, onSearchChange, search])

  return (
    <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} sx={{ mb: 2 }}>
      <SearchInput
        value={search}
        onChange={setDraft}
        placeholder="Search shops by name, code, or email"
        label="Search shops"
      />
      <TextField
        select
        size="small"
        label="Status"
        value={status}
        onChange={(event) => onStatusChange(event.target.value as ShopStatus | '')}
        sx={{ minWidth: { sm: 180 } }}
      >
        {statuses.map((option) => (
          <MenuItem key={option.value || 'all'} value={option.value}>{option.label}</MenuItem>
        ))}
      </TextField>
    </Stack>
  )
}
