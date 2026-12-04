import { Box, type BoxProps } from '@mui/material'

export function PageContainer(props: BoxProps) {
  return <Box component="main" sx={{ width: '100%', maxWidth: 1800, mx: 'auto', p: { xs: 1.5, sm: 2, lg: 2.5 } }} {...props} />
}
