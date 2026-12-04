import { Box } from '@mui/material'

export function BrandMark({ size = 40 }: { size?: number }) {
  return (
    <Box
      component="img"
      src="/favicon.svg"
      alt=""
      aria-hidden="true"
      sx={{ width: size, height: size, flex: '0 0 auto', borderRadius: size * 0.3, boxShadow: '0 5px 14px rgba(70,95,255,0.2)' }}
    />
  )
}
