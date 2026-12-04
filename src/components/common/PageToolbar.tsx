import { Stack, type StackProps } from '@mui/material'

export function PageToolbar(props: StackProps) {
  return <Stack direction={{ xs: 'column', sm: 'row' }} alignItems={{ xs: 'stretch', sm: 'center' }} spacing={1.5} {...props} />
}
