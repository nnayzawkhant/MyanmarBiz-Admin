import { useState } from 'react'
import { Box, Collapse, Drawer, List, ListItemButton, ListItemIcon, ListItemText, Tooltip, Typography } from '@mui/material'
import DashboardOutlinedIcon from '@mui/icons-material/DashboardOutlined'
import StorefrontOutlinedIcon from '@mui/icons-material/StorefrontOutlined'
import PeopleAltOutlinedIcon from '@mui/icons-material/PeopleAltOutlined'
import AdminPanelSettingsOutlinedIcon from '@mui/icons-material/AdminPanelSettingsOutlined'
import CardMembershipOutlinedIcon from '@mui/icons-material/CardMembershipOutlined'
import DomainOutlinedIcon from '@mui/icons-material/DomainOutlined'
import PaymentsOutlinedIcon from '@mui/icons-material/PaymentsOutlined'
import AssessmentOutlinedIcon from '@mui/icons-material/AssessmentOutlined'
import HistoryOutlinedIcon from '@mui/icons-material/HistoryOutlined'
import SettingsOutlinedIcon from '@mui/icons-material/SettingsOutlined'
import GppGoodOutlinedIcon from '@mui/icons-material/GppGoodOutlined'
import ExpandLessIcon from '@mui/icons-material/ExpandLess'
import ExpandMoreIcon from '@mui/icons-material/ExpandMore'
import WorkspacePremiumOutlinedIcon from '@mui/icons-material/WorkspacePremiumOutlined'
import { Link as RouterLink, NavLink, useLocation } from 'react-router-dom'
import { navigationItems } from '../../constants/navigation'
import { useAppSelector } from '../../app/hooks'
import type { NavigationItem } from '../../types/navigation'
import { BrandMark } from '../common/BrandMark'
import { useLanguage } from '../../localization/useLanguage'
import { translate } from '../../localization/translations'

const drawerWidth = 220
const collapsedWidth = 72

const iconByLabel = {
  Dashboard: DashboardOutlinedIcon,
  Shops: StorefrontOutlinedIcon,
  Users: PeopleAltOutlinedIcon,
  'Roles & permissions': AdminPanelSettingsOutlinedIcon,
  'Product moderation': GppGoodOutlinedIcon,
  Subscriptions: CardMembershipOutlinedIcon,
  Domains: DomainOutlinedIcon,
  Payments: PaymentsOutlinedIcon,
  Reports: AssessmentOutlinedIcon,
  'Audit logs': HistoryOutlinedIcon,
  'System settings': SettingsOutlinedIcon,
  Operations: AssessmentOutlinedIcon,
  'Reports & Analytics': AssessmentOutlinedIcon,
  Administration: SettingsOutlinedIcon,
} satisfies Record<string, typeof DashboardOutlinedIcon>

interface AppSidebarProps {
  mobile: boolean
  mobileOpen: boolean
  onMobileClose: () => void
}

export function AppSidebar({ mobile, mobileOpen, onMobileClose }: AppSidebarProps) {
  const collapsed = useAppSelector((state) => state.ui.sidebarCollapsed)
  const permissions = useAppSelector((state) => state.permissions.permissions)
  const location = useLocation()
  const { language } = useLanguage()
  const [expanded, setExpanded] = useState<Record<string, boolean>>({
    Operations: true,
    'Reports & Analytics': true,
    Administration: true,
  })
  const width = collapsed && !mobile ? collapsedWidth : drawerWidth

  const canShow = (permission?: string) => permissions === null || !permission || permissions.includes(permission)
  const visibleItems = navigationItems.map((item) => ({
    ...item,
    children: item.children?.filter((child) => canShow(child.permission)),
  })).filter((item) => canShow(item.permission) && (!item.children || item.children.length > 0))

  const renderItem = (item: NavigationItem, isChild = false) => {
    const Icon = iconByLabel[item.label as keyof typeof iconByLabel] ?? DashboardOutlinedIcon
    const active = location.pathname === item.path || (item.path !== '/' && location.pathname.startsWith(`${item.path}/`))
    const isGroup = Boolean(item.children?.length)
    const childActive = item.children?.some((child) =>
      location.pathname === child.path || location.pathname.startsWith(`${child.path}/`),
    ) ?? false
    const open = expanded[item.label] ?? childActive
    const label = translate(item.label, language)
    const button = (
      <ListItemButton
        component={isGroup ? 'button' : NavLink}
        to={isGroup ? undefined : item.path}
        selected={!isGroup && active}
        onClick={() => {
          if (isGroup) setExpanded((current) => ({ ...current, [item.label]: !open }))
          else if (mobile) onMobileClose()
        }}
        aria-expanded={isGroup ? open : undefined}
        sx={{
          minHeight: isChild ? 40 : 44,
          mb: 0.45,
          px: 1.35,
          pl: collapsed && !mobile ? 1.35 : isChild ? 2.25 : 1.35,
          justifyContent: collapsed && !mobile ? 'center' : 'flex-start',
          borderRadius: 2.5,
          color: active ? '#087b50' : isGroup && childActive ? '#172b4d' : '#40516a',
          '&.Mui-selected': {
            color: '#087b50',
            bgcolor: '#e5f7ef',
            '&:hover': { bgcolor: '#def4e9' },
            '&::before': {
              content: '""',
              position: 'absolute',
              left: 0,
              top: '22%',
              height: '56%',
              width: 3,
              borderRadius: 3,
              bgcolor: '#12a66a',
            },
          },
          '&:hover': { bgcolor: '#f5f8fa' },
        }}
      >
        <ListItemIcon sx={{ minWidth: collapsed && !mobile ? 0 : 36, justifyContent: 'center', color: 'inherit' }}>
          <Icon sx={{ fontSize: isChild ? 19 : 21 }} />
        </ListItemIcon>
        {(!collapsed || mobile) && (
          <ListItemText
            primary={label}
            slotProps={{ primary: { variant: 'body2', sx: { fontWeight: active ? 700 : isGroup && childActive ? 650 : 550, whiteSpace: 'nowrap', fontSize: 13 } } }}
          />
        )}
        {isGroup && (!collapsed || mobile) && (open ? <ExpandLessIcon fontSize="small" /> : <ExpandMoreIcon fontSize="small" />)}
      </ListItemButton>
    )

    return (
      <Box
        key={item.label}
        sx={{
          mt: isGroup ? 1 : 0,
          pt: isGroup ? 0.6 : 0,
          ...(item.label === 'Operations' ? { borderTop: '1px solid #edf1f5' } : {}),
        }}
      >
        {collapsed && !mobile ? <Tooltip title={label} placement="right">{button}</Tooltip> : button}
        {isGroup && (!collapsed || mobile) && (
          <Collapse in={open} timeout="auto" unmountOnExit>
            <List disablePadding>{item.children?.map((child) => renderItem(child, true))}</List>
          </Collapse>
        )}
      </Box>
    )
  }

  return (
    <Drawer
      variant={mobile ? 'temporary' : 'permanent'}
      open={mobile ? mobileOpen : true}
      onClose={onMobileClose}
      ModalProps={{ keepMounted: true }}
      sx={{
        width: mobile ? drawerWidth : width,
        flexShrink: 0,
        '& .MuiDrawer-paper': {
          width: mobile ? drawerWidth : width,
          boxSizing: 'border-box',
          borderRight: '1px solid #edf0f5',
          bgcolor: '#ffffff',
          transition: 'width 180ms ease',
          overflowX: 'hidden',
        },
      }}
    >
      <Box
        component={RouterLink}
        to="/dashboard"
        aria-label="MyanmarBiz Platform Owner dashboard"
        sx={{
          height: 68,
          display: 'flex',
          alignItems: 'center',
          px: collapsed && !mobile ? 1.5 : 2,
          gap: 1.1,
          color: 'inherit',
          textDecoration: 'none',
          borderBottom: '1px solid #edf1f5',
        }}
      >
        <BrandMark size={38} />
        {(!collapsed || mobile) && <Box sx={{ minWidth: 0 }}>
          <Typography variant="subtitle1" noWrap sx={{ fontWeight: 800, letterSpacing: '-0.035em', lineHeight: 1.2, color: '#132747' }}>MyanmarBiz</Typography>
          <Typography variant="caption" color="text.secondary" noWrap sx={{ fontSize: 10, lineHeight: 1.5 }}>Platform Owner</Typography>
        </Box>}
      </Box>
      <Box sx={{ px: collapsed && !mobile ? 1 : 1.3, py: 1.5, overflowY: 'auto', flex: 1, scrollbarWidth: 'none', '&::-webkit-scrollbar': { display: 'none' } }}>
        {(!collapsed || mobile) && <Typography variant="overline" color="text.disabled" sx={{ display: 'block', px: 1.2, pb: 1, fontSize: 10, fontWeight: 800, letterSpacing: '0.12em' }}>{translate('Workspace', language)}</Typography>}
        <List disablePadding>{visibleItems.map((item) => renderItem(item))}</List>
      </Box>
      {(!collapsed || mobile) && <Box sx={{ p: 1.75, pt: 0 }}>
        <Box sx={{ p: 1.25, borderRadius: 3, textAlign: 'center', border: '1px solid #e8f0e9', background: 'linear-gradient(145deg, #fff9e8 0%, #f5faef 55%, #e2f5e9 100%)' }}>
          <WorkspacePremiumOutlinedIcon sx={{ color: '#e7a000', mb: 0.25, fontSize: 24 }} />
          <Typography variant="caption" sx={{ display: 'block', fontWeight: 750, color: '#233752' }}>{translate('Platform Owner', language)}</Typography>
          <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 0.25, fontSize: 10 }}>{translate('Global administration', language)}</Typography>
        </Box>
      </Box>}
    </Drawer>
  )
}
