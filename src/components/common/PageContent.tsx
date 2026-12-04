import { Box, type BoxProps } from '@mui/material'

export function PageContent(props: BoxProps) {
  return <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }} {...props} />
}
