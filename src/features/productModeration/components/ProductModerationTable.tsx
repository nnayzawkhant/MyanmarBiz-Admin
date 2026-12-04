import { useMemo } from 'react'
import { Button, Stack, Typography } from '@mui/material'
import type { GridColDef, GridPaginationModel } from '@mui/x-data-grid'
import { DataTable } from '../../../components/tables/DataTable'
import { StatusChip } from '../../../components/tables/StatusChip'
import { formatDate } from '../../../utils/formatters'
import type { ModeratableProduct } from '../productModerationTypes'

interface ProductModerationTableProps {
  rows: ModeratableProduct[]
  loading: boolean
  rowCount: number
  paginationModel: GridPaginationModel
  onPaginationModelChange: (model: GridPaginationModel) => void
  onRemove: (product: ModeratableProduct) => void
}

export function ProductModerationTable({
  rows,
  loading,
  rowCount,
  paginationModel,
  onPaginationModelChange,
  onRemove,
}: ProductModerationTableProps) {
  const columns = useMemo<GridColDef<ModeratableProduct>[]>(() => [
    {
      field: 'name',
      headerName: 'Product',
      minWidth: 200,
      flex: 1.1,
      renderCell: ({ row }) => (
        <Stack minWidth={0}>
          <Typography variant="body2" fontWeight={650} noWrap>{row.name}</Typography>
          <Typography variant="caption" color="text.secondary" noWrap>{row.sku || 'No SKU'}</Typography>
        </Stack>
      ),
    },
    { field: 'shop_name', headerName: 'Shop', minWidth: 150, flex: 0.9 },
    { field: 'category_name', headerName: 'Category', minWidth: 140, valueGetter: (_value, row) => row.category_name || 'Uncategorized' },
    {
      field: 'selling_price',
      headerName: 'Price',
      minWidth: 120,
      valueGetter: (_value, row) => `${row.selling_price} ${row.currency ?? ''}`.trim(),
    },
    { field: 'status', headerName: 'Status', minWidth: 110, renderCell: ({ value }) => <StatusChip status={String(value)} /> },
    { field: 'created_at', headerName: 'Added', minWidth: 130, valueFormatter: (value) => formatDate(value) },
    {
      field: 'actions',
      headerName: 'Actions',
      width: 120,
      sortable: false,
      filterable: false,
      renderCell: ({ row }) => (
        <Button
          color="error"
          size="small"
          onClick={(event) => {
            event.stopPropagation()
            onRemove(row)
          }}
        >
          Remove
        </Button>
      ),
    },
  ], [onRemove])

  return (
    <DataTable
      ariaLabel="Products for platform moderation"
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
