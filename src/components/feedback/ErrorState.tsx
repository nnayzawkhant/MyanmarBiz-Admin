import { Box, Button, Typography } from '@mui/material'
import ReportProblemOutlinedIcon from '@mui/icons-material/ReportProblemOutlined'

interface ErrorStateProps {
  title?: string
  message: string
  onRetry?: () => void
}

export function ErrorState({ title = 'Something went wrong', message, onRetry }: ErrorStateProps) {
  return (
    <Box sx={{ minHeight: 300, display: 'grid', placeContent: 'center', justifyItems: 'center', textAlign: 'center', gap: 1.5, p: 3 }}>
      <ReportProblemOutlinedIcon color="error" sx={{ fontSize: 38 }} />
      <Typography variant="h4">{title}</Typography>
      <Typography color="text.secondary" sx={{ maxWidth: 480 }}>{message}</Typography>
      {onRetry && <Button variant="outlined" onClick={onRetry}>Try again</Button>}
    </Box>
  )
}
