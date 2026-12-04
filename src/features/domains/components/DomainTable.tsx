import { useCallback, useMemo } from 'react'
import { Box, Stack, Typography } from '@mui/material'
import type { GridColDef, GridPaginationModel } from '@mui/x-data-grid'
import { DataTable } from '../../../components/tables/DataTable'
import { RowViewButton } from '../../../components/tables/RowViewButton'
import { formatDate } from '../../../utils/formatters'
import { useLanguage } from '../../../localization/useLanguage'
import { translate } from '../../../localization/translations'
import type { ShopDomain } from '../domainTypes'
import { DomainActionMenu } from './DomainActionMenu'
import { DomainStatusChip } from './DomainStatusChip'
import { DomainTypeChip } from './DomainTypeChip'

interface DomainTableProps {
  rows: ShopDomain[]
  loading: boolean
  rowCount: number
  paginationModel: GridPaginationModel
  onPaginationModelChange: (model: GridPaginationModel) => void
  onView: (domain: ShopDomain) => void
}

export function DomainTable({ rows, loading, rowCount, paginationModel, onPaginationModelChange, onView }: DomainTableProps) {
  const { language } = useLanguage()
  const tr = useCallback((value: string) => translate(value, language), [language])
  const columns = useMemo<GridColDef<ShopDomain>[]>(() => [
    {
      field: 'domain',
      headerName: tr('Domain'),
      minWidth: 210,
      flex: 1.1,
      sortable: false,
      renderCell: ({ row }) => (
        <Stack minWidth={0}>
          <Typography variant="body2" fontWeight={650} noWrap>{row.domain}</Typography>
          <Typography variant="caption" color="text.secondary">ID {row.id}</Typography>
        </Stack>
      ),
    },
    {
      field: 'shop',
      headerName: tr('Shop'),
      minWidth: 170,
      flex: 1,
      sortable: false,
      renderCell: ({ row }) => (
        <Box minWidth={0}>
          <Typography variant="body2" noWrap>{row.shop.name}</Typography>
          <Typography variant="caption" color="text.secondary" noWrap>{row.shop.code || row.shop.slug}</Typography>
        </Box>
      ),
    },
    { field: 'type', headerName: tr('Type'), minWidth: 145, sortable: false, renderCell: ({ row }) => <DomainTypeChip type={row.type} /> },
    { field: 'status', headerName: tr('Status'), minWidth: 175, sortable: false, renderCell: ({ row }) => <DomainStatusChip status={row.status} /> },
    { field: 'is_primary', headerName: tr('Primary'), minWidth: 95, sortable: false, valueGetter: (_value, row) => tr(row.is_primary ? 'Yes' : 'No') },
    { field: 'created_at', headerName: tr('Created'), minWidth: 130, sortable: false, valueFormatter: (value) => formatDate(value) },
    {
      field: 'actions',
      headerName: tr('Actions'),
      width: 156,
      sortable: false,
      filterable: false,
      renderCell: ({ row }) => (
        <Stack direction="row" spacing={0.5} alignItems="center">
          <RowViewButton recordName={row.domain} onClick={() => onView(row)} />
          <DomainActionMenu domain={row} />
        </Stack>
      ),
    },
  ], [onView, tr])

  return (
    <DataTable
      ariaLabel="Platform domains"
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
