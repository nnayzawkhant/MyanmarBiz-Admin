import { useCallback, useMemo } from 'react'
import { Avatar, Box, Stack, Typography } from '@mui/material'
import type { GridColDef, GridPaginationModel } from '@mui/x-data-grid'
import { DataTable } from '../../../components/tables/DataTable'
import { RowViewButton } from '../../../components/tables/RowViewButton'
import { useLanguage } from '../../../localization/useLanguage'
import { translate } from '../../../localization/translations'
import { formatDate } from '../../../utils/formatters'
import type { PlatformUser } from '../userTypes'
import { UserActionMenu } from './UserActionMenu'
import { UserRoleChip } from './UserRoleChip'
import { UserStatusChip } from './UserStatusChip'

interface UserTableProps {
  rows: PlatformUser[]
  loading: boolean
  rowCount: number
  paginationModel: GridPaginationModel
  onPaginationModelChange: (model: GridPaginationModel) => void
  onView: (user: PlatformUser) => void
}

function initials(name: string): string {
  return name.trim().split(/\s+/).slice(0, 2).map((part) => part.charAt(0)).join('').toUpperCase() || '?'
}

export function UserTable({ rows, loading, rowCount, paginationModel, onPaginationModelChange, onView }: UserTableProps) {
  const { language } = useLanguage()
  const tr = useCallback((value: string) => translate(value, language), [language])
  const columns = useMemo<GridColDef<PlatformUser>[]>(() => [
    { field: 'id', headerName: tr('ID'), width: 76, sortable: false },
    {
      field: 'name',
      headerName: tr('User'),
      minWidth: 200,
      flex: 1.1,
      sortable: false,
      renderCell: ({ row }) => (
        <Stack direction="row" spacing={1.25} alignItems="center" minWidth={0}>
          <Avatar sx={{ width: 34, height: 34, fontSize: 12 }}>{initials(row.name)}</Avatar>
          <Typography variant="body2" fontWeight={650} noWrap>{row.name}</Typography>
        </Stack>
      ),
    },
    { field: 'email', headerName: tr('Email'), minWidth: 200, flex: 1, sortable: false },
    { field: 'phone', headerName: tr('Phone'), minWidth: 130, sortable: false, valueGetter: (_value, row) => row.phone || '—' },
    {
      field: 'roles',
      headerName: tr('Roles'),
      minWidth: 180,
      flex: 0.9,
      sortable: false,
      renderCell: ({ row }) => <UserRoleChip roles={row.roles ?? []} />,
    },
    {
      field: 'owned_shops',
      headerName: tr('Owned shops'),
      minWidth: 150,
      sortable: false,
      renderCell: ({ row }) => {
        const shops = row.owned_shops ?? []
        if (shops.length === 0) return <Typography variant="body2" color="text.secondary">None</Typography>
        return (
          <Stack direction="row" alignItems="center" spacing={0.5} minWidth={0}>
            <Box minWidth={0}><Typography variant="body2" noWrap>{shops[0]?.name}</Typography></Box>
            {shops.length > 1 && <Typography variant="caption" color="text.secondary">+{shops.length - 1}</Typography>}
          </Stack>
        )
      },
    },
    { field: 'status', headerName: tr('Status'), minWidth: 115, sortable: false, renderCell: ({ row }) => <UserStatusChip status={row.status} /> },
    { field: 'created_at', headerName: tr('Created'), minWidth: 130, sortable: false, valueFormatter: (value) => formatDate(value) },
    {
      field: 'actions',
      headerName: tr('Actions'),
      width: 156,
      sortable: false,
      filterable: false,
      renderCell: ({ row }) => (
        <Stack direction="row" spacing={0.5} alignItems="center">
          <RowViewButton recordName={row.name} onClick={() => onView(row)} />
          <UserActionMenu user={row} />
        </Stack>
      ),
    },
  ], [onView, tr])

  return (
    <DataTable
      ariaLabel="Platform users"
      rows={rows}
      columns={columns}
      loading={loading}
      rowCount={rowCount}
      paginationMode="server"
      paginationModel={paginationModel}
      onPaginationModelChange={onPaginationModelChange}
      pageSizeOptions={[10, 20, 50, 100]}
      getRowId={(row) => row.id}
      sx={{ '& .MuiDataGrid-cell': { overflow: 'hidden' } }}
    />
  )
}
