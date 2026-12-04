import { DataGrid, type DataGridProps, type GridLocaleText, type GridValidRowModel } from '@mui/x-data-grid'
import { enUS } from '@mui/x-data-grid/locales'
import { Box } from '@mui/material'
import { useLanguage } from '../../localization/useLanguage'
import { translate } from '../../localization/translations'

type DataTableProps<Row extends GridValidRowModel> = Pick<
  DataGridProps<Row>,
  'columns' | 'rows' | 'loading' | 'paginationModel' | 'onPaginationModelChange' | 'rowCount' | 'paginationMode' | 'sortingMode' | 'sortModel' | 'onSortModelChange' | 'slots' | 'slotProps' | 'initialState' | 'getRowId' | 'sx' | 'pageSizeOptions'
> & {
  ariaLabel: string
}

export function DataTable<Row extends GridValidRowModel>({ ariaLabel, ...props }: DataTableProps<Row>) {
  const { language } = useLanguage()
  const localeText: Partial<GridLocaleText> | undefined = language === 'my'
    ? {
        ...Object.fromEntries(
          Object.entries(enUS.components.MuiDataGrid.defaultProps.localeText).map(([key, value]) => [
            key,
            typeof value === 'string' ? translate(value, language) : value,
          ]),
        ),
        noRowsLabel: 'အတန်းမရှိပါ',
        noResultsOverlayLabel: 'ရလဒ်မတွေ့ပါ။',
        toolbarQuickFilterPlaceholder: 'ရှာဖွေရန်…',
        toolbarFiltersTooltipActive: (count: number) => `စစ်ထုတ်မှု ${new Intl.NumberFormat('my-MM').format(count)} ခု အသုံးပြုနေသည်`,
        columnMenuAriaLabel: (column: string) => `${translate(column, language)} ကော်လံအတွက် မီနူး`,
        columnHeaderFiltersTooltipActive: (count: number) => `စစ်ထုတ်မှု ${new Intl.NumberFormat('my-MM').format(count)} ခု`,
        footerRowSelected: (count: number) => `${new Intl.NumberFormat('my-MM').format(count)} အတန်း ရွေးချယ်ထားသည်`,
        footerTotalRows: 'အတန်းစုစုပေါင်း:',
        footerTotalVisibleRows: (visibleCount: number, totalCount: number) => `${new Intl.NumberFormat('my-MM').format(visibleCount)} / ${new Intl.NumberFormat('my-MM').format(totalCount)} အတန်း`,
        paginationRowsPerPage: 'တစ်မျက်နှာလျှင် အတန်းရေ:',
        paginationDisplayedRows: ({ from, to, count }) => {
          const number = new Intl.NumberFormat('my-MM')
          return count === -1
            ? `${number.format(from)}–${number.format(to)} ကို ပြနေသည်`
            : `${number.format(count)} ခုအနက် ${number.format(from)}–${number.format(to)} ကို ပြနေသည်`
        },
        paginationItemAriaLabel: (type) => ({
          first: 'ပထမစာမျက်နှာသို့ သွားရန်',
          last: 'နောက်ဆုံးစာမျက်နှာသို့ သွားရန်',
          previous: 'ယခင်စာမျက်နှာသို့ သွားရန်',
          next: 'နောက်စာမျက်နှာသို့ သွားရန်',
        })[type],
      } as Partial<GridLocaleText>
    : undefined

  return (
    <Box sx={{
      width: '100%',
      '& .MuiDataGrid-columnHeaderTitle': { fontWeight: 700 },
      '& .MuiDataGrid-cell:focus, & .MuiDataGrid-columnHeader:focus': { outline: 'none' },
      '& .MuiDataGrid-row': { cursor: 'default' },
      '& .MuiDataGrid-row:hover': { backgroundColor: 'action.hover' },
      '& .MuiDataGrid-columnHeaders': { backgroundColor: 'background.default' },
      '& .MuiDataGrid-footerContainer': { borderTop: '1px solid', borderColor: 'divider' },
    }}>
      <DataGrid
        autoHeight
        disableRowSelectionOnClick
        pageSizeOptions={[10, 25, 50, 100]}
        aria-label={ariaLabel}
        localeText={localeText}
        sx={{ border: 0, '& .MuiDataGrid-columnHeaders': { borderBottom: '1px solid', borderColor: 'divider' }, '& .MuiDataGrid-cell': { py: 0.75 } }}
        {...props}
      />
    </Box>
  )
}
