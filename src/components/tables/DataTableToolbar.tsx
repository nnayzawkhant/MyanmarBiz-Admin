import { Stack, Typography } from '@mui/material'
import type { ReactNode } from 'react'
import { PageToolbar } from '../common/PageToolbar'
import { SearchInput } from './SearchInput'

interface DataTableToolbarProps {
  title?: string
  description?: string
  searchValue?: string
  onSearchChange?: (value: string) => void
  actions?: ReactNode
}

export function DataTableToolbar({ title, description, searchValue, onSearchChange, actions }: DataTableToolbarProps) {
  return (
    <PageToolbar justifyContent="space-between">
      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={{ xs: 1, sm: 2 }} alignItems={{ xs: 'stretch', sm: 'center' }}>
        {(title || description) && <Stack spacing={0.25}>
          {title && <Typography variant="h5">{title}</Typography>}
          {description && <Typography variant="body2" color="text.secondary">{description}</Typography>}
        </Stack>}
        {searchValue !== undefined && onSearchChange && <SearchInput value={searchValue} onChange={onSearchChange} />}
      </Stack>
      {actions && <Stack direction="row" spacing={1} alignItems="center">{actions}</Stack>}
    </PageToolbar>
  )
}
