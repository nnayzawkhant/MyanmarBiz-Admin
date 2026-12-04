import { useCallback, useMemo } from 'react'
import { Chip, Stack, Typography } from '@mui/material'
import type { GridColDef, GridPaginationModel } from '@mui/x-data-grid'
import { DataTable } from '../../../components/tables/DataTable'
import { RowViewButton } from '../../../components/tables/RowViewButton'
import { useLanguage } from '../../../localization/useLanguage'
import { translate } from '../../../localization/translations'
import type { Role } from '../roleTypes'
import { isProtectedRole } from '../roleSelectors'
import { RoleActionMenu } from './RoleActionMenu'

interface RoleTableProps {
  rows: Role[]
  loading: boolean
  rowCount: number
  paginationModel: GridPaginationModel
  onPaginationModelChange: (model: GridPaginationModel) => void
  onView: (role: Role) => void
}

export function RoleTable({ rows, loading, rowCount, paginationModel, onPaginationModelChange, onView }: RoleTableProps) {
  const { language } = useLanguage()
  const tr = useCallback((value: string) => translate(value, language), [language])
  const columns = useMemo<GridColDef<Role>[]>(() => [
    {
      field: 'name',
      headerName: tr('Role'),
      minWidth: 180,
      flex: 1,
      sortable: false,
      renderCell: ({ row }) => (
        <Stack minWidth={0}>
          <Typography variant="body2" fontWeight={650} noWrap>{row.name}</Typography>
          <Typography variant="caption" color="text.secondary" noWrap>{row.slug}</Typography>
        </Stack>
      ),
    },
    { field: 'description', headerName: tr('Description'), minWidth: 190, flex: 1, sortable: false, valueGetter: (_value, row) => row.description || '—' },
    {
      field: 'permissions',
      headerName: tr('Permissions'),
      width: 130,
      sortable: false,
      valueGetter: (_value, row) => row.permissions?.length ?? 0,
    },
    {
      field: 'protection',
      headerName: tr('Protection'),
      minWidth: 120,
      sortable: false,
      renderCell: ({ row }) => isProtectedRole(row.slug)
        ? <Chip size="small" label="Protected" variant="outlined" />
        : <Typography variant="body2" color="text.secondary">Standard</Typography>,
    },
    {
      field: 'users',
      headerName: tr('Users'),
      minWidth: 110,
      sortable: false,
      renderCell: () => <Typography variant="body2" color="text.secondary">Not provided</Typography>,
    },
    {
      field: 'actions',
      headerName: tr('Actions'),
      width: 156,
      sortable: false,
      filterable: false,
      renderCell: ({ row }) => (
        <Stack direction="row" spacing={0.5} alignItems="center">
          <RowViewButton recordName={row.name} onClick={() => onView(row)} />
          <RoleActionMenu role={row} />
        </Stack>
      ),
    },
  ], [onView, tr])

  return (
    <DataTable
      ariaLabel="Platform roles"
      rows={rows}
      columns={columns}
      loading={loading}
      rowCount={rowCount}
      paginationMode="server"
      paginationModel={paginationModel}
      onPaginationModelChange={onPaginationModelChange}
      pageSizeOptions={[10, 20, 50, 100]}
      getRowId={(row) => row.id}
    />
  )
}
