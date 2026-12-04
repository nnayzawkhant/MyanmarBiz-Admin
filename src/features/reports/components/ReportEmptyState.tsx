import { Alert } from '@mui/material'

export function ReportEmptyState({ message = 'No report data available for the selected period.' }: { message?: string }) {
  return <Alert severity="info">{message}</Alert>
}
