import { CircularProgress, Stack, Typography } from '@mui/material'

export function LoadingSpinner({ label = 'Loading' }: { label?: string }) {
  return <Stack direction="row" alignItems="center" justifyContent="center" spacing={1.5} role="status" aria-live="polite">
    <CircularProgress size={20} aria-label={label} />
    <Typography variant="body2" color="text.secondary">{label}</Typography>
  </Stack>
}
