import { useEffect, useState } from 'react'
import { AppBar, Avatar, Box, ButtonBase, IconButton, InputBase, Menu, MenuItem, Toolbar, Tooltip, Typography } from '@mui/material'
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown'
import MenuOutlinedIcon from '@mui/icons-material/MenuOutlined'
import MenuOpenOutlinedIcon from '@mui/icons-material/MenuOpenOutlined'
import NotificationsNoneOutlinedIcon from '@mui/icons-material/NotificationsNoneOutlined'
import SearchOutlinedIcon from '@mui/icons-material/SearchOutlined'
import { useMatches, useNavigate } from 'react-router-dom'
import { useAppDispatch, useAppSelector } from '../../app/hooks'
import { toggleSidebar } from '../../features/ui/uiSlice'
import { useLogoutMutation } from '../../features/auth/authApi'
import type { RouteMetadata } from '../../types/navigation'
import { useSuccessSnackbar } from '../feedback/SuccessSnackbar'
import { LanguageToggle } from '../common/LanguageToggle'
import { useLanguage } from '../../localization/useLanguage'
import { translate } from '../../localization/translations'

interface AppHeaderProps {
  mobile: boolean
  onMobileMenuClick: () => void
}

function isRouteMetadata(value: unknown): value is RouteMetadata {
  return typeof value === 'object' && value !== null && 'title' in value && typeof value.title === 'string'
}

export function AppHeader({ mobile, onMobileMenuClick }: AppHeaderProps) {
  const dispatch = useAppDispatch()
  const collapsed = useAppSelector((state) => state.ui.sidebarCollapsed)
  const user = useAppSelector((state) => state.auth.user)
  const matches = useMatches()
  const navigate = useNavigate()
  const showSuccess = useSuccessSnackbar()
  const { language } = useLanguage()
  const [logout, { isLoading }] = useLogoutMutation()
  const [accountAnchor, setAccountAnchor] = useState<HTMLElement | null>(null)
  const [notificationAnchor, setNotificationAnchor] = useState<HTMLElement | null>(null)
  const [search, setSearch] = useState('')
  const routeTitles = matches.map((match) => match.handle).filter(isRouteMetadata).map(({ title }) => title)
  const pageTitle = routeTitles.at(-1) ?? 'Platform Admin'
  const appName = import.meta.env.VITE_APP_NAME?.trim() || 'MyanmarBiz Admin'
  const initials = user?.name.split(/\s+/).slice(0, 2).map((part) => part.charAt(0)).join('').toUpperCase() || 'A'

  useEffect(() => {
    document.title = `${pageTitle} | ${appName}`
  }, [appName, pageTitle])

  const handleLogout = async () => {
    setAccountAnchor(null)
    await logout().unwrap().catch(() => undefined)
    showSuccess('Logged out successfully.')
    navigate('/login', { replace: true })
  }

  const submitSearch = () => {
    const value = search.trim()
    if (!value) return
    navigate(`/shops?search=${encodeURIComponent(value)}`)
    setSearch('')
  }

  return (
    <AppBar
      position="fixed"
      color="inherit"
      elevation={0}
      sx={{
        width: { md: `calc(100% - ${collapsed ? 72 : 220}px)` },
        ml: { md: `${collapsed ? 72 : 220}px` },
        borderBottom: '1px solid #e9eef3',
        bgcolor: 'rgba(255,255,255,0.94)',
        backdropFilter: 'blur(16px)',
        transition: 'width 180ms ease, margin 180ms ease',
      }}
    >
      <Toolbar sx={{ minHeight: '68px !important', px: { xs: 1.25, sm: 2, lg: 2.5 }, gap: { xs: 0.75, sm: 1.25 } }}>
        <Tooltip title={translate(mobile ? 'Open navigation' : collapsed ? 'Expand navigation' : 'Collapse navigation', language)}>
          <IconButton
            aria-label={translate(mobile ? 'Open navigation' : collapsed ? 'Expand navigation' : 'Collapse navigation', language)}
            onClick={mobile ? onMobileMenuClick : () => dispatch(toggleSidebar())}
            sx={{
              width: 40,
              height: 40,
              flexShrink: 0,
              color: '#30435c',
              bgcolor: '#f6f8fa',
              '&:hover': { bgcolor: '#edf3f0', color: '#078653' },
            }}
          >
            {mobile || collapsed ? <MenuOutlinedIcon fontSize="small" /> : <MenuOpenOutlinedIcon fontSize="small" />}
          </IconButton>
        </Tooltip>

        <Box
          sx={{
            display: 'flex',
            flex: 1,
            minWidth: 0,
            maxWidth: 620,
            alignItems: 'center',
            gap: 1,
            mx: { xs: 0.25, sm: 1.5, lg: 3 },
            px: 1.5,
            py: 0.85,
            borderRadius: 5,
            bgcolor: '#f4f6f9',
            border: '1px solid #edf0f4',
            color: '#78869a',
            transition: 'border-color 160ms ease, box-shadow 160ms ease, background-color 160ms ease',
            '&:focus-within': {
              bgcolor: '#fff',
              borderColor: '#9dd9bd',
              boxShadow: '0 0 0 3px rgba(18,166,106,0.09)',
            },
          }}
        >
          <SearchOutlinedIcon fontSize="small" />
          <InputBase
            value={search}
            placeholder={translate('Search shops', language)}
            inputProps={{ 'aria-label': translate('Search shops', language) }}
            onChange={(event) => setSearch(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === 'Enter') submitSearch()
            }}
            sx={{ flex: 1, minWidth: 0, fontSize: 13, color: '#233752', '& input': { p: 0 } }}
          />
          <IconButton
            aria-label={translate('Search shops', language)}
            size="small"
            onClick={submitSearch}
            sx={{ color: '#50627a', mr: -0.5 }}
          >
            <SearchOutlinedIcon fontSize="small" />
          </IconButton>
        </Box>

        <Box sx={{ flex: { xs: 0, md: 1 }, minWidth: 0 }} />
        <Box sx={{ flexShrink: 0 }}>
          <LanguageToggle />
        </Box>
        <Tooltip title={translate('Notifications', language)}>
          <IconButton
            aria-label={translate('Notifications', language)}
            onClick={(event) => setNotificationAnchor(event.currentTarget)}
            sx={{ width: 40, height: 40, flexShrink: 0, color: '#42536b' }}
          >
            <NotificationsNoneOutlinedIcon />
          </IconButton>
        </Tooltip>
        <Menu anchorEl={notificationAnchor} open={Boolean(notificationAnchor)} onClose={() => setNotificationAnchor(null)}>
          <MenuItem disabled>{translate('Notification integration is not connected yet.', language)}</MenuItem>
        </Menu>

        <ButtonBase
          aria-label={translate('Open account menu', language)}
          aria-haspopup="menu"
          onClick={(event) => setAccountAnchor(event.currentTarget)}
          sx={{
            display: 'flex',
            minWidth: 0,
            flexShrink: 0,
            alignItems: 'center',
            gap: 1,
            px: { xs: 0.25, sm: 0.75 },
            py: 0.5,
            borderRadius: 3,
            textAlign: 'left',
            '&:hover': { bgcolor: '#f5f8fa' },
          }}
        >
          <Avatar sx={{ width: 34, height: 34, fontSize: 12, fontWeight: 800, bgcolor: '#dff4e9', color: '#118052', boxShadow: '0 0 0 3px #f4faf6' }}>
            {initials}
          </Avatar>
          <Box sx={{ display: { xs: 'none', sm: 'block' }, minWidth: 0, maxWidth: { sm: 120, lg: 170 } }}>
            <Typography variant="body2" noWrap sx={{ fontWeight: 700, fontSize: 12.5, color: '#21344f' }}>
              {user?.name || translate('Platform Owner', language)}
            </Typography>
            <Typography variant="caption" noWrap sx={{ display: 'block', fontSize: 10, lineHeight: 1.3, color: '#77869a' }}>
              {translate('Platform Owner', language)}
            </Typography>
          </Box>
          <ArrowDropDownIcon sx={{ display: { xs: 'none', sm: 'block' }, color: '#65758a', fontSize: 20 }} />
        </ButtonBase>
        <Menu
          anchorEl={accountAnchor}
          open={Boolean(accountAnchor)}
          onClose={() => setAccountAnchor(null)}
          anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
          transformOrigin={{ vertical: 'top', horizontal: 'right' }}
        >
          <Box sx={{ px: 2, py: 1.25, minWidth: 220 }}>
            <Typography variant="subtitle2">{user?.name}</Typography>
            <Typography variant="caption" color="text.secondary">{user?.email}</Typography>
            <Typography variant="caption" display="block" color="text.secondary">{translate('Platform Owner', language)}</Typography>
          </Box>
          <MenuItem disabled>{translate('Profile', language)}</MenuItem>
          <MenuItem disabled>{translate('Change password', language)}</MenuItem>
          <MenuItem onClick={handleLogout} disabled={isLoading}>{isLoading ? translate('Signing out…', language) : translate('Sign out', language)}</MenuItem>
        </Menu>
      </Toolbar>
    </AppBar>
  )
}
