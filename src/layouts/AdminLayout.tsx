import { useState } from 'react'
import { Box, useMediaQuery, useTheme } from '@mui/material'
import { Outlet } from 'react-router-dom'
import { AppHeader } from '../components/layout/AppHeader'
import { AppSidebar } from '../components/layout/AppSidebar'
import { useAppSelector } from '../app/hooks'

const desktopDrawerWidth = 220
const desktopCollapsedWidth = 72

export function AdminLayout() {
  const theme = useTheme()
  const mobile = useMediaQuery(theme.breakpoints.down('md'))
  const collapsed = useAppSelector((state) => state.ui.sidebarCollapsed)
  const [mobileOpen, setMobileOpen] = useState(false)
  const contentOffset = collapsed ? desktopCollapsedWidth : desktopDrawerWidth

  return (
    <Box sx={{ minHeight: '100vh' }}>
      <AppSidebar mobile={mobile} mobileOpen={mobileOpen} onMobileClose={() => setMobileOpen(false)} />
      <AppHeader mobile={mobile} onMobileMenuClick={() => setMobileOpen(true)} />
      <Box
        component="div"
        sx={{
          ml: { md: `${contentOffset}px` },
          pt: '68px',
          minHeight: '100vh',
          transition: 'margin 180ms ease',
        }}
      >
        <Outlet />
      </Box>
    </Box>
  )
}
