import type { ComponentType } from 'react'
import { Avatar, Card, CardContent, Skeleton, Stack, Typography } from '@mui/material'
import type { SvgIconProps } from '@mui/material/SvgIcon'

type StatTone = 'primary' | 'success' | 'warning' | 'error' | 'info' | 'secondary'

interface StatCardProps {
  title: string
  value: string
  detail?: string
  icon: ComponentType<SvgIconProps>
  tone?: StatTone
  loading?: boolean
}

const toneStyles: Record<StatTone, { background: string; icon: string; accent: string }> = {
  primary: { background: '#e7fbf2', icon: '#0ca56f', accent: '#0ca56f' },
  success: { background: '#e9f4ff', icon: '#287be3', accent: '#287be3' },
  warning: { background: '#fff3e8', icon: '#ee8613', accent: '#ee8613' },
  error: { background: '#f5edff', icon: '#9a56e8', accent: '#9a56e8' },
  info: { background: '#eaf5ff', icon: '#2485d5', accent: '#2485d5' },
  secondary: { background: '#f4edff', icon: '#9055dd', accent: '#9055dd' },
}

export function StatCard({ title, value, detail, icon: Icon, tone = 'primary', loading = false }: StatCardProps) {
  const colors = toneStyles[tone]
  return (
    <Card sx={{ height: '100%', overflow: 'hidden', position: 'relative', borderColor: `${colors.accent}24`, background: `linear-gradient(125deg, ${colors.background}, #fff 84%)` }}>
      <CardContent sx={{ p: 1.75, '&:last-child': { pb: 1.75 } }}>
        <Stack direction="row" justifyContent="space-between" alignItems="center" spacing={1.5}>
          <Stack spacing={0.65} minWidth={0}>
            <Typography variant="body2" color="text.secondary">{title}</Typography>
            {loading
              ? <Skeleton variant="text" width={130} height={35} />
              : <Typography variant="h3" sx={{ fontSize: { xs: 22, sm: 25 }, overflowWrap: 'anywhere', color: '#152847', fontWeight: 800 }}>{value}</Typography>}
            {loading
              ? <Skeleton variant="text" width={105} />
              : detail && <Typography variant="caption" color="text.secondary" noWrap>{detail}</Typography>}
          </Stack>
          <Avatar variant="rounded" sx={{ width: 46, height: 46, borderRadius: 2.5, bgcolor: colors.background, color: colors.icon, flexShrink: 0 }}>
            <Icon fontSize="small" aria-hidden="true" />
          </Avatar>
        </Stack>
      </CardContent>
    </Card>
  )
}

export function StatCardSkeleton() {
  return (
    <Card aria-label="Loading dashboard metric">
      <CardContent sx={{ p: 2.5, '&:last-child': { pb: 2.5 } }}>
        <Skeleton variant="text" width={105} />
        <Skeleton variant="text" width={140} height={40} sx={{ mt: 1 }} />
        <Skeleton variant="text" width={90} sx={{ mt: 0.5 }} />
      </CardContent>
    </Card>
  )
}
