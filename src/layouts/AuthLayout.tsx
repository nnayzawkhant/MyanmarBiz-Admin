import { Box, Container, Stack, Typography } from '@mui/material'
import { Outlet } from 'react-router-dom'
import { BrandMark } from '../components/common/BrandMark'
import { LanguageToggle } from '../components/common/LanguageToggle'

export function AuthLayout() {
  return (
    <Box sx={{ minHeight: '100vh', display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1.05fr 0.95fr' }, bgcolor: 'background.paper', position: 'relative' }}>
      <Box sx={{ position: 'absolute', top: 2, right: 2, zIndex: 2 }}><LanguageToggle /></Box>
      <Box sx={{ display: { xs: 'none', md: 'flex' }, flexDirection: 'column', justifyContent: 'space-between', p: { md: 6, lg: 9 }, color: '#fffdf8', background: 'radial-gradient(circle at 15% 15%, rgba(183,133,66,.3), transparent 34%), linear-gradient(145deg, #123f30 0%, #176b4b 58%, #2c8060 100%)' }}>
        <Stack direction="row" alignItems="center" spacing={1.5}>
          <BrandMark size={42} />
          <Typography variant="h5">MyanmarBiz</Typography>
        </Stack>
        <Box maxWidth={520}>
          <Typography variant="h1" sx={{ fontSize: { md: 44, lg: 54 }, lineHeight: 1.12 }}>One platform.<br />Every business.</Typography>
          <Typography sx={{ mt: 2.5, color: 'rgba(255,255,255,.76)', fontSize: 17, maxWidth: 430 }}>Securely oversee the MyanmarBiz platform and the businesses growing on it.</Typography>
        </Box>
        <Typography variant="caption" sx={{ color: 'rgba(255,255,255,.65)' }}>MyanmarBiz Platform Administration</Typography>
      </Box>
      <Box sx={{ display: 'grid', placeItems: 'center', p: { xs: 2.5, sm: 4 } }}>
        <Container maxWidth="sm"><Outlet /></Container>
      </Box>
    </Box>
  )
}
