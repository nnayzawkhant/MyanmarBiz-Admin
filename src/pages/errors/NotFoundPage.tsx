import { Button, Stack, Typography } from '@mui/material'
import SearchOffOutlinedIcon from '@mui/icons-material/SearchOffOutlined'
import { Link as RouterLink } from 'react-router-dom'
import { PageContainer } from '../../components/common/PageContainer'
import { LanguageToggle } from '../../components/common/LanguageToggle'

export function NotFoundPage() {
  return (
    <PageContainer sx={{ minHeight: '70vh', display: 'grid', placeItems: 'center', position: 'relative' }}>
      <Stack sx={{ position: 'absolute', top: 2, right: 2 }}><LanguageToggle /></Stack>
      <Stack alignItems="center" textAlign="center" spacing={2}>
        <SearchOffOutlinedIcon color="primary" sx={{ fontSize: 64 }} />
        <Typography variant="h1" sx={{ fontSize: 56 }}>404</Typography>
        <Typography variant="h3">Page not found</Typography>
        <Typography color="text.secondary">The page may have moved or the address may be incorrect.</Typography>
        <Button component={RouterLink} to="/dashboard" variant="contained">Go to dashboard</Button>
      </Stack>
    </PageContainer>
  )
}
