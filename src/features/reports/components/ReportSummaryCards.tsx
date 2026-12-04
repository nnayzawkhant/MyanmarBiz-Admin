import { Grid } from '@mui/material'
import StorefrontOutlinedIcon from '@mui/icons-material/StorefrontOutlined'
import CheckCircleOutlineOutlinedIcon from '@mui/icons-material/CheckCircleOutlineOutlined'
import AddBusinessOutlinedIcon from '@mui/icons-material/AddBusinessOutlined'
import PeopleAltOutlinedIcon from '@mui/icons-material/PeopleAltOutlined'
import CardMembershipOutlinedIcon from '@mui/icons-material/CardMembershipOutlined'
import { StatCard } from '../../dashboard/components/StatCard'
import { formatReportNumber } from '../reportUtils'
import type { PlatformDashboardCounts, PlatformReportOverview } from '../reportTypes'

export function ReportSummaryCards({
  overview,
  dashboard,
  loading,
}: {
  overview?: PlatformReportOverview
  dashboard?: PlatformDashboardCounts
  loading: boolean
}) {
  const subscriptions = dashboard?.subscriptions ?? {}
  const totalSubscriptions = Object.values(subscriptions).reduce((total, count) => total + count, 0)
  const activeSubscriptions = subscriptions.active ?? 0
  const cards = [
    { title: 'Total shops', value: dashboard ? formatReportNumber(dashboard.shops.total) : '—', icon: StorefrontOutlinedIcon, tone: 'primary' as const },
    { title: 'Active shops', value: dashboard ? formatReportNumber(dashboard.shops.active) : '—', icon: CheckCircleOutlineOutlinedIcon, tone: 'success' as const },
    { title: 'New shops in period', value: overview ? formatReportNumber(overview.shops_created) : '—', icon: AddBusinessOutlinedIcon, tone: 'info' as const },
    { title: 'Registered users in period', value: overview ? formatReportNumber(overview.users_registered) : '—', icon: PeopleAltOutlinedIcon, tone: 'secondary' as const },
    { title: 'Current subscriptions', value: dashboard ? formatReportNumber(totalSubscriptions) : '—', icon: CardMembershipOutlinedIcon, tone: 'primary' as const },
    { title: 'Active subscriptions', value: dashboard ? formatReportNumber(activeSubscriptions) : '—', icon: CheckCircleOutlineOutlinedIcon, tone: 'success' as const },
  ]

  return (
    <Grid container spacing={2} sx={{ mb: 2.5 }}>
      {cards.map((card) => (
        <Grid key={card.title} size={{ xs: 12, sm: 6, lg: 4 }}>
          <StatCard {...card} loading={loading} />
        </Grid>
      ))}
    </Grid>
  )
}
