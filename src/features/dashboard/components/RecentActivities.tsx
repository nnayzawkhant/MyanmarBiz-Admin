import { Avatar, Box, Card, CardContent, Skeleton, Stack, Typography } from '@mui/material'
import HistoryOutlinedIcon from '@mui/icons-material/HistoryOutlined'
import { EmptyState } from '../../../components/common/EmptyState'
import { formatRelativeTime } from '../../../utils/formatters'
import type { DashboardActivity } from '../dashboardTypes'

interface RecentActivitiesProps {
  activities?: DashboardActivity[]
  loading?: boolean
}

export function RecentActivities({ activities = [], loading = false }: RecentActivitiesProps) {
  return (
    <Card sx={{ height: '100%' }}>
      <CardContent sx={{ p: 2.5 }}>
        <Typography variant="h5" sx={{ mb: 1.5 }}>Recent platform activity</Typography>
        {activities.length === 0 && !loading
          ? <EmptyState title="No recent activity available." description="Platform-owner actions on shops, users, plans, and domains will appear here." />
          : loading
            ? <Stack spacing={2}>{[0, 1, 2].map((item) => <Skeleton key={item} variant="rounded" height={44} />)}</Stack>
            : (
            <Stack spacing={2.25}>
              {activities.map((activity) => (
                <Stack key={activity.id} direction="row" spacing={1.5} alignItems="flex-start">
                  <Avatar sx={{ width: 34, height: 34, bgcolor: 'primary.light', color: 'primary.main' }}>
                    <HistoryOutlinedIcon fontSize="small" aria-hidden="true" />
                  </Avatar>
                  <Box minWidth={0} flex={1}>
                    <Typography variant="body2" fontWeight={650}>{activity.action.replaceAll('_', ' ')}</Typography>
                    <Typography variant="caption" color="text.secondary">
                      {[activity.user_name, activity.shop_name].filter(Boolean).join(' · ') || 'Platform event'}
                    </Typography>
                  </Box>
                  <Typography variant="caption" color="text.secondary" whiteSpace="nowrap">
                    {formatRelativeTime(activity.created_at)}
                  </Typography>
                </Stack>
              ))}
            </Stack>
          )}
      </CardContent>
    </Card>
  )
}
