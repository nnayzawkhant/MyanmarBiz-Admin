import { TablePagination as MuiTablePagination } from '@mui/material'

interface PaginationProps {
  page: number
  rowsPerPage: number
  total: number
  onPageChange: (page: number) => void
  onRowsPerPageChange: (rowsPerPage: number) => void
}

export function Pagination({ page, rowsPerPage, total, onPageChange, onRowsPerPageChange }: PaginationProps) {
  return (
    <MuiTablePagination
      component="div"
      count={total}
      page={page}
      rowsPerPage={rowsPerPage}
      rowsPerPageOptions={[10, 25, 50, 100]}
      onPageChange={(_event, nextPage) => onPageChange(nextPage)}
      onRowsPerPageChange={(event) => onRowsPerPageChange(Number(event.target.value))}
      labelRowsPerPage="Rows"
    />
  )
}
