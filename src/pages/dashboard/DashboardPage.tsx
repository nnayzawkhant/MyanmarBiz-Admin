import { Box, Card, CardContent, Grid, Typography } from '@mui/material'
import StorefrontOutlinedIcon from '@mui/icons-material/StorefrontOutlined'
import PeopleAltOutlinedIcon from '@mui/icons-material/PeopleAltOutlined'
import DomainOutlinedIcon from '@mui/icons-material/DomainOutlined'
import CardMembershipOutlinedIcon from '@mui/icons-material/CardMembershipOutlined'
import PendingActionsOutlinedIcon from '@mui/icons-material/PendingActionsOutlined'
import PauseCircleOutlineOutlinedIcon from '@mui/icons-material/PauseCircleOutlineOutlined'
import { Navigate } from 'react-router-dom'
import { useGetDashboardQuery } from '../../features/dashboard/dashboardApi'
import { DashboardHeader } from '../../features/dashboard/components/DashboardHeader'
import { StatCard, StatCardSkeleton } from '../../features/dashboard/components/StatCard'
import { ShopGrowthChart } from '../../features/dashboard/components/ShopGrowthChart'
import { RecentShops } from '../../features/dashboard/components/RecentShops'
import { RecentActivities } from '../../features/dashboard/components/RecentActivities'
import { PageContainer } from '../../components/common/PageContainer'
import { ErrorState } from '../../components/feedback/ErrorState'
import { formatNumber } from '../../utils/formatters'
import type { ComponentType } from 'react'
import type { SvgIconProps } from '@mui/material/SvgIcon'

const statisticColors = [
  { background: '#e5faf0', color: '#0ca56f' },
  { background: '#f3edff', color: '#9452de' },
  { background: '#fff2e4', color: '#e97b0c' },
  { background: '#e8f4ff', color: '#2983e8' },
]

function PlatformStatistic({ label, value, icon: Icon, index }: {
  label: string
  value: string
  icon: ComponentType<SvgIconProps>
  index: number
}) {
  const color = statisticColors[index % statisticColors.length]!
  return (
    <Box sx={{ p: 1.25, minWidth: 0, borderRadius: 2, textAlign: 'center', bgcolor: color.background }}>
      <Box sx={{ width: 34, height: 34, mx: 'auto', mb: 0.75, display: 'grid', placeItems: 'center', borderRadius: 2, bgcolor: '#ffffffa8', color: color.color }}>
        <Icon fontSize="small" />
      </Box>
      <Typography variant="caption" color="text.secondary" noWrap sx={{ display: 'block' }}>{label}</Typography>
      <Typography variant="h5" sx={{ mt: 0.2, fontWeight: 800, color: '#152847' }}>{value}</Typography>
    </Box>
  )
}

function isHttpError(error: unknown, status: number): boolean {
  return typeof error === 'object' && error !== null && 'status' in error && error.status === status
}

export function DashboardPage() {
  const { data, isLoading, isFetching, isError, error, refetch } = useGetDashboardQuery()

  if (isError && isHttpError(error, 403)) return <Navigate to="/errors/403" replace />
  if (isError && !data) {
    return (
      <PageContainer>
        <ErrorState
          title="Dashboard unavailable"
          message="Unable to load dashboard data."
          onRetry={() => void refetch()}
        />
      </PageContainer>
    )
  }

  const metrics = data ? [
    { title: 'Total shops', value: formatNumber(data.shops.total), detail: `${formatNumber(data.shops.active)} active`, icon: StorefrontOutlinedIcon, tone: 'primary' as const },
    { title: 'Platform accounts', value: formatNumber(data.users.total), detail: `${formatNumber(data.users.active)} active`, icon: PeopleAltOutlinedIcon, tone: 'success' as const },
    { title: 'Active subscriptions', value: formatNumber(data.subscriptions.active ?? 0), detail: `${formatNumber(data.subscriptions.trial ?? 0)} on trial`, icon: CardMembershipOutlinedIcon, tone: 'warning' as const },
    { title: 'Pending domains', value: formatNumber(data.pending_domains), detail: 'Awaiting platform review', icon: DomainOutlinedIcon, tone: 'secondary' as const },
  ] : []

  return (
    <PageContainer>
      <DashboardHeader isFetching={isFetching} onRefresh={() => void refetch()} />
      {isError && data && (
        <ErrorState
          title="Dashboard refresh failed"
          message="Unable to refresh dashboard data. Showing the most recently loaded values."
          onRetry={() => void refetch()}
        />
      )}
      <Grid container spacing={1.5}>
        {isLoading || !data
          ? Array.from({ length: 4 }, (_, item) => item).map((item) => (
              <Grid key={item} size={{ xs: 12, sm: 6, lg: 3 }}>
                <StatCardSkeleton />
              </Grid>
            ))
          : metrics.map((metric) => (
              <Grid key={metric.title} size={{ xs: 12, sm: 6, lg: 3 }}>
                <StatCard {...metric} />
              </Grid>
            ))}
        <Grid size={{ xs: 12, lg: 6 }}>
          <ShopGrowthChart series={data?.shop_growth} loading={isLoading && !data} />
        </Grid>
        <Grid size={{ xs: 12, lg: 6 }}>
          <RecentShops shops={data?.recent_shops} loading={isLoading && !data} />
        </Grid>
        <Grid size={{ xs: 12, lg: 6 }}>
          <Card sx={{ height: '100%' }}>
            <CardContent sx={{ p: 1.75 }}>
              <Typography variant="h5" sx={{ mb: 1.25 }}>Platform operations</Typography>
              <Box sx={{ display: 'grid', gridTemplateColumns: { xs: 'repeat(2, minmax(0, 1fr))', sm: 'repeat(4, minmax(0, 1fr))', lg: 'repeat(2, minmax(0, 1fr))' }, gap: 1 }}>
                <PlatformStatistic label="Pending shops" value={formatNumber(data?.shops.pending ?? 0)} icon={PendingActionsOutlinedIcon} index={0} />
                <PlatformStatistic label="Suspended shops" value={formatNumber(data?.shops.suspended ?? 0)} icon={PauseCircleOutlineOutlinedIcon} index={1} />
                <PlatformStatistic label="Pending accounts" value={formatNumber(data?.users.pending ?? 0)} icon={PeopleAltOutlinedIcon} index={2} />
                <PlatformStatistic label="Trial subscriptions" value={formatNumber(data?.subscriptions.trial ?? 0)} icon={CardMembershipOutlinedIcon} index={3} />
              </Box>
            </CardContent>
          </Card>
        </Grid>
        <Grid size={{ xs: 12, lg: 6 }}>
          <RecentActivities activities={data?.recent_activities} loading={isLoading && !data} />
        </Grid>
      </Grid>
    </PageContainer>
  )
}
