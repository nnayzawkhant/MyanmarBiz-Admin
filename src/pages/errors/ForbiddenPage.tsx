import { Button, Stack, Typography } from '@mui/material'
import GppBadOutlinedIcon from '@mui/icons-material/GppBadOutlined'
import { Link as RouterLink } from 'react-router-dom'
import { PageContainer } from '../../components/common/PageContainer'
import { LanguageToggle } from '../../components/common/LanguageToggle'

export function ForbiddenPage() {
  return (
    <PageContainer sx={{ minHeight: '70vh', display: 'grid', placeItems: 'center', position: 'relative' }}>
      <Stack sx={{ position: 'absolute', top: 2, right: 2 }}><LanguageToggle /></Stack>
      <Stack alignItems="center" textAlign="center" spacing={2}>
        <GppBadOutlinedIcon color="error" sx={{ fontSize: 64 }} />
        <Typography variant="h1" sx={{ fontSize: 56 }}>403</Typography>
        <Typography variant="h3">Access denied</Typography>
        <Typography color="text.secondary" maxWidth={460}>Your account does not have permission to access the Platform Owner administration area.</Typography>
        <Button component={RouterLink} to="/login" variant="contained">Return to sign in</Button>
      </Stack>
    </PageContainer>
  )
}
