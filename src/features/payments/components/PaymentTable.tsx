import { useCallback, useMemo } from 'react'
import { Box, Stack, Typography } from '@mui/material'
import type { GridColDef, GridPaginationModel } from '@mui/x-data-grid'
import { DataTable } from '../../../components/tables/DataTable'
import { RowViewButton } from '../../../components/tables/RowViewButton'
import { formatDate, formatDateTime } from '../../../utils/formatters'
import { useLanguage } from '../../../localization/useLanguage'
import { translate } from '../../../localization/translations'
import { formatPaymentAmount } from '../paymentFormatters'
import type { SubscriptionPayment } from '../paymentTypes'
import { PaymentActionMenu } from './PaymentActionMenu'
import { PaymentMethodChip } from './PaymentMethodChip'
import { PaymentStatusChip } from './PaymentStatusChip'

interface PaymentTableProps {
  rows: SubscriptionPayment[]
  loading: boolean
  rowCount: number
  paginationModel: GridPaginationModel
  onPaginationModelChange: (model: GridPaginationModel) => void
  onView: (payment: SubscriptionPayment) => void
}

export function PaymentTable({
  rows,
  loading,
  rowCount,
  paginationModel,
  onPaginationModelChange,
  onView,
}: PaymentTableProps) {
  const { language } = useLanguage()
  const tr = useCallback((value: string) => translate(value, language), [language])
  const columns = useMemo<GridColDef<SubscriptionPayment>[]>(() => [
    {
      field: 'reference',
      headerName: tr('Payment reference'),
      minWidth: 170,
      flex: 0.9,
      sortable: false,
      renderCell: ({ row }) => (
        <Stack minWidth={0}>
          <Typography variant="body2" fontWeight={650} noWrap>{row.reference || '—'}</Typography>
          <Typography variant="caption" color="text.secondary">Payment #{row.id}</Typography>
        </Stack>
      ),
    },
    {
      field: 'shop_name',
      headerName: tr('Shop'),
      minWidth: 180,
      flex: 1,
      sortable: false,
      renderCell: ({ row }) => (
        <Box minWidth={0}>
          <Typography variant="body2" noWrap>{row.shop_name}</Typography>
          <Typography variant="caption" color="text.secondary">Shop #{row.shop_id}</Typography>
        </Box>
      ),
    },
    {
      field: 'subscription',
      headerName: tr('Subscription'),
      minWidth: 170,
      sortable: false,
      renderCell: ({ row }) => (
        <Stack minWidth={0}>
          <Typography variant="body2" noWrap>{row.plan}</Typography>
          <Typography variant="caption" color="text.secondary">Subscription #{row.subscription_id}</Typography>
        </Stack>
      ),
    },
    {
      field: 'amount',
      headerName: tr('Amount'),
      minWidth: 140,
      sortable: false,
      valueGetter: (_value, row) => formatPaymentAmount(row.amount, ''),
    },
    { field: 'currency', headerName: tr('Currency'), minWidth: 95, sortable: false },
    { field: 'method', headerName: tr('Payment method'), minWidth: 155, sortable: false, renderCell: ({ row }) => <PaymentMethodChip method={row.method} /> },
    { field: 'paid_at', headerName: tr('Payment date'), minWidth: 145, sortable: false, valueFormatter: (value) => formatDate(value) },
    { field: 'status', headerName: tr('Status'), minWidth: 145, sortable: false, renderCell: ({ row }) => <PaymentStatusChip status={row.status} /> },
    { field: 'created_at', headerName: tr('Created at'), minWidth: 155, sortable: false, valueFormatter: (value) => formatDateTime(value) },
    {
      field: 'actions',
      headerName: tr('Actions'),
      width: 156,
      sortable: false,
      filterable: false,
      renderCell: ({ row }) => (
        <Stack direction="row" spacing={0.5} alignItems="center">
          <RowViewButton recordName={`${tr('Payment')} #${row.id}`} onClick={() => onView(row)} />
          <PaymentActionMenu payment={row} showView={false} />
        </Stack>
      ),
    },
  ], [onView, tr])

  return (
    <DataTable
      ariaLabel="Platform subscription payments"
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
