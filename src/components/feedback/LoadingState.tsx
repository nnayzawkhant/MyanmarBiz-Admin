import { Box } from '@mui/material'
import { LoadingSpinner } from './LoadingSpinner'

export function LoadingState({ label = 'Loading data' }: { label?: string }) {
  return <Box sx={{ py: 7 }}><LoadingSpinner label={label} /></Box>
}
