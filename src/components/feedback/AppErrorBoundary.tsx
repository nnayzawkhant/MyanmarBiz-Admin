import { Component, type ReactNode } from 'react'
import { Box, Button, Stack, Typography } from '@mui/material'
import ReportProblemOutlinedIcon from '@mui/icons-material/ReportProblemOutlined'

interface AppErrorBoundaryProps {
  children: ReactNode
}

interface AppErrorBoundaryState {
  hasError: boolean
}

export class AppErrorBoundary extends Component<AppErrorBoundaryProps, AppErrorBoundaryState> {
  state: AppErrorBoundaryState = { hasError: false }

  static getDerivedStateFromError(): AppErrorBoundaryState {
    return { hasError: true }
  }

  render() {
    if (this.state.hasError) {
      return (
        <Box role="alert" sx={{ minHeight: '100vh', display: 'grid', placeItems: 'center', p: 3 }}>
          <Stack spacing={2} alignItems="center" textAlign="center">
            <ReportProblemOutlinedIcon color="error" sx={{ fontSize: 44 }} />
            <Typography variant="h2">Something went wrong</Typography>
            <Typography color="text.secondary" maxWidth={440}>
              Please try again or contact support if the problem continues.
            </Typography>
            <Button variant="contained" onClick={() => window.location.reload()}>
              Reload page
            </Button>
          </Stack>
        </Box>
      )
    }

    return this.props.children
  }
}
