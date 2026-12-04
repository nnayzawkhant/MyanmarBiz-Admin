import { Box, Button, CircularProgress, Stack, Typography } from '@mui/material'
import RefreshOutlinedIcon from '@mui/icons-material/RefreshOutlined'

interface DashboardHeaderProps {
  isFetching: boolean
  onRefresh: () => void
}

export function DashboardHeader({ isFetching, onRefresh }: DashboardHeaderProps) {
  return (
    <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} sx={{ alignItems: { sm: 'center' }, justifyContent: 'space-between', mb: 2 }}>
      <Box sx={{ borderLeft: '5px solid #0ca56f', pl: 1.5 }}>
        <Typography variant="h2" sx={{ fontSize: { xs: 24, sm: 27 }, color: '#152847', fontWeight: 800 }}>Dashboard</Typography>
        <Typography variant="body2" color="text.secondary">Overview of platform activity and business performance.</Typography>
      </Box>
        <Button
          variant="contained"
          startIcon={isFetching ? <CircularProgress size={16} color="inherit" /> : <RefreshOutlinedIcon />}
          onClick={onRefresh}
          disabled={isFetching}
          aria-label="Refresh dashboard data"
          sx={{ borderRadius: 5, px: 2, alignSelf: { xs: 'flex-start', sm: 'center' } }}
        >
          Refresh
        </Button>
    </Stack>
  )
}
