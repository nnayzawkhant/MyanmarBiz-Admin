import { useCallback, useMemo } from 'react'
import { Avatar, Box, Stack, Typography } from '@mui/material'
import type { GridColDef, GridPaginationModel, GridSortModel } from '@mui/x-data-grid'
import { DataTable } from '../../../components/tables/DataTable'
import { RowViewButton } from '../../../components/tables/RowViewButton'
import { StatusChip } from '../../../components/tables/StatusChip'
import { useLanguage } from '../../../localization/useLanguage'
import { translate } from '../../../localization/translations'
import { formatDate } from '../../../utils/formatters'
import type { Shop } from '../shopTypes'
import { ShopActionMenu } from './ShopActionMenu'

interface ShopTableProps {
  rows: Shop[]
  loading: boolean
  rowCount: number
  paginationModel: GridPaginationModel
  sortModel: GridSortModel
  onPaginationModelChange: (model: GridPaginationModel) => void
  onSortModelChange: (model: GridSortModel) => void
  onView: (shop: Shop) => void
}

function initials(name: string): string {
  return name.trim().split(/\s+/).slice(0, 2).map((part) => part.charAt(0)).join('').toUpperCase() || 'S'
}

export function ShopTable({
  rows,
  loading,
  rowCount,
  paginationModel,
  sortModel,
  onPaginationModelChange,
  onSortModelChange,
  onView,
}: ShopTableProps) {
  const { language } = useLanguage()
  const tr = useCallback((value: string) => translate(value, language), [language])
  const columns = useMemo<GridColDef<Shop>[]>(() => [
    {
      field: 'name',
      headerName: tr('Shop'),
      minWidth: 200,
      flex: 1.15,
      renderCell: ({ row }) => (
        <Stack direction="row" spacing={1.25} alignItems="center" minWidth={0}>
          <Avatar sx={{ width: 34, height: 34, fontSize: 12 }}>{initials(row.name)}</Avatar>
          <Box minWidth={0}>
            <Typography variant="body2" fontWeight={650} noWrap>{row.name}</Typography>
            <Typography variant="caption" color="text.secondary" noWrap>{row.code}</Typography>
          </Box>
        </Stack>
      ),
    },
    {
      field: 'owner',
      headerName: tr('Owner'),
      minWidth: 160,
      flex: 1,
      sortable: false,
      renderCell: ({ row }) => row.owner
        ? <Box><Typography variant="body2">{row.owner.name}</Typography><Typography variant="caption" color="text.secondary">{row.owner.email}</Typography></Box>
        : <Typography variant="body2" color="text.secondary">Not provided by API</Typography>,
    },
    {
      field: 'primary_domain',
      headerName: tr('Primary domain'),
      minWidth: 150,
      sortable: false,
      valueGetter: (_value, row) => row.primary_domain || 'Not provided',
    },
    {
      field: 'status',
      headerName: tr('Status'),
      minWidth: 115,
      renderCell: ({ value }) => <StatusChip status={String(value)} />,
    },
    {
      field: 'subscription',
      headerName: tr('Subscription'),
      minWidth: 130,
      sortable: false,
      renderCell: ({ row }) => row.subscription
        ? <StatusChip status={row.subscription.status} label={row.subscription.plan_name ? `${row.subscription.plan_name} · ${row.subscription.status}` : row.subscription.status} />
        : <Typography variant="body2" color="text.secondary">Not provided</Typography>,
    },
    {
      field: 'created_at',
      headerName: tr('Created'),
      minWidth: 130,
      valueFormatter: (value) => formatDate(value),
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
          <ShopActionMenu shop={row} />
        </Stack>
      ),
    },
  ], [onView, tr])

  return (
    <DataTable
      ariaLabel="Platform shops"
      rows={rows}
      columns={columns}
      loading={loading}
      rowCount={rowCount}
      paginationMode="server"
      paginationModel={paginationModel}
      onPaginationModelChange={onPaginationModelChange}
      pageSizeOptions={[10, 20, 50, 100]}
      sortingMode="server"
      sortModel={sortModel}
      onSortModelChange={onSortModelChange}
      getRowId={(row) => row.id}
      sx={{
        '& .MuiDataGrid-cell': { overflow: 'hidden' },
      }}
    />
  )
}
