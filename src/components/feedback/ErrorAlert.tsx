import { Alert } from '@mui/material'

export function ErrorAlert({ message, onRetry }: { message: string; onRetry?: () => void }) {
  return <Alert severity="error" action={onRetry ? <button type="button" onClick={onRetry}>Retry</button> : undefined}>{message}</Alert>
}
