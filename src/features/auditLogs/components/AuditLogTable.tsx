import { useCallback, useMemo } from 'react'
import { Box, Stack, Typography } from '@mui/material'
import type { GridColDef, GridPaginationModel } from '@mui/x-data-grid'
import { DataTable } from '../../../components/tables/DataTable'
import { RowViewButton } from '../../../components/tables/RowViewButton'
import { formatDateTime } from '../../../utils/formatters'
import { useLanguage } from '../../../localization/useLanguage'
import { translate } from '../../../localization/translations'
import type { AuditLog } from '../auditLogTypes'
import { AuditLogActionChip } from './AuditLogActionChip'
import { AuditLogModuleChip } from './AuditLogModuleChip'

export function AuditLogTable({
  rows,
  loading,
  rowCount,
  paginationModel,
  onPaginationModelChange,
  onView,
}: {
  rows: AuditLog[]
  loading: boolean
  rowCount: number
  paginationModel: GridPaginationModel
  onPaginationModelChange: (model: GridPaginationModel) => void
  onView: (log: AuditLog) => void
}) {
  const { language } = useLanguage()
  const tr = useCallback((value: string) => translate(value, language), [language])
  const columns = useMemo<GridColDef<AuditLog>[]>(() => [
    { field: 'timestamp', headerName: tr('Timestamp'), minWidth: 165, sortable: false, valueFormatter: (value) => formatDateTime(value) },
    {
      field: 'actor',
      headerName: tr('Actor'),
      minWidth: 190,
      flex: 1,
      sortable: false,
      renderCell: ({ row }) => row.user
        ? <Stack minWidth={0}><Typography variant="body2" noWrap>{row.user.name}</Typography><Typography variant="caption" color="text.secondary" noWrap>{row.user.email}</Typography></Stack>
        : <Typography variant="body2" color="text.secondary">System / deleted user</Typography>,
    },
    { field: 'action', headerName: tr('Action'), minWidth: 180, sortable: false, renderCell: ({ row }) => <AuditLogActionChip action={row.action} /> },
    { field: 'module', headerName: tr('Module'), minWidth: 135, sortable: false, renderCell: ({ row }) => <AuditLogModuleChip module={row.module} /> },
    {
      field: 'resource',
      headerName: tr('Resource'),
      minWidth: 170,
      sortable: false,
      renderCell: ({ row }) => (
        <Box minWidth={0}>
          <Typography variant="body2" noWrap>{row.entity_type || '—'}</Typography>
          {row.entity_id !== null && <Typography variant="caption" color="text.secondary">ID {row.entity_id}</Typography>}
        </Box>
      ),
    },
    {
      field: 'shop',
      headerName: tr('Shop'),
      minWidth: 160,
      sortable: false,
      renderCell: ({ row }) => row.shop
        ? <Typography variant="body2" noWrap>{row.shop.name} (#{row.shop.id})</Typography>
        : <Typography variant="body2" color="text.secondary">—</Typography>,
    },
    { field: 'ip_address', headerName: tr('IP address'), minWidth: 135, sortable: false, valueGetter: (_value, row) => row.ip_address ?? '—' },
    {
      field: 'actions',
      headerName: tr('Actions'),
      width: 140,
      sortable: false,
      filterable: false,
      renderCell: ({ row }) => (
        <RowViewButton
          recordName={`${tr('Audit log')} #${row.id}`}
          onClick={() => onView(row)}
        />
      ),
    },
  ], [onView, tr])

  return (
    <DataTable
      ariaLabel="Platform audit logs"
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
