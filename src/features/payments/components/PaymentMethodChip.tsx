import { Chip } from '@mui/material'

function readableMethod(method: string | null): string {
  if (!method) return 'Not provided'
  return method.replaceAll('_', ' ').replace(/\b\w/g, (letter) => letter.toUpperCase())
}

export function PaymentMethodChip({ method }: { method: string | null }) {
  return <Chip size="small" variant="outlined" label={readableMethod(method)} />
}
