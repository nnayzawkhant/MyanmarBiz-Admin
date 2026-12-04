import { Avatar, Box, Button, ButtonBase, Card, CardContent, Skeleton, Stack, Typography } from '@mui/material'
import { Link as RouterLink } from 'react-router-dom'
import ArrowForwardOutlinedIcon from '@mui/icons-material/ArrowForwardOutlined'
import { EmptyState } from '../../../components/common/EmptyState'
import { StatusChip } from '../../../components/tables/StatusChip'
import { formatDate } from '../../../utils/formatters'
import type { DashboardShop } from '../dashboardTypes'

interface RecentShopsProps {
  shops?: DashboardShop[]
  loading?: boolean
}

function getInitials(name: string): string {
  return name.trim().split(/\s+/).slice(0, 2).map((part) => part.charAt(0)).join('').toUpperCase() || 'S'
}

export function RecentShops({ shops = [], loading = false }: RecentShopsProps) {
  return (
    <Card sx={{ height: '100%' }}>
      <CardContent sx={{ p: 1.75 }}>
        <Stack direction="row" sx={{ alignItems: 'center', justifyContent: 'space-between', mb: 0.75 }}>
          <Typography variant="h5">Recent shops</Typography>
          <Button component={RouterLink} to="/shops" size="small" endIcon={<ArrowForwardOutlinedIcon />} sx={{ minWidth: 0, px: 0.75 }}>View all</Button>
        </Stack>
        {shops.length === 0 && !loading
          ? <EmptyState title="No recent shops available." description="Recent shops are not included in the dashboard API response." />
          : loading
            ? <Stack spacing={2}>{[0, 1, 2].map((item) => <Skeleton key={item} variant="rounded" height={56} />)}</Stack>
            : (
            <Stack divider={<Box sx={{ borderBottom: 1, borderColor: 'divider' }} />}>
              {shops.map((shop) => (
                <ButtonBase
                  key={shop.id}
                  component={RouterLink}
                  to={`/shops/${shop.id}`}
                  sx={{ width: '100%', py: 0.9, textAlign: 'left', justifyContent: 'flex-start', borderRadius: 1.5 }}
                >
                  <Stack direction="row" spacing={1.5} alignItems="center" width="100%" minWidth={0}>
                    <Avatar src={shop.logo_url ?? undefined} alt={shop.logo_url ? shop.name : undefined}>
                      {shop.logo_url ? null : getInitials(shop.name)}
                    </Avatar>
                    <Box minWidth={0} flex={1}>
                      <Typography variant="subtitle2" noWrap>{shop.name}</Typography>
                      <Typography variant="caption" color="text.secondary" noWrap>
                        {shop.domain || formatDate(shop.created_at)}
                      </Typography>
                    </Box>
                    <StatusChip status={shop.status} />
                  </Stack>
                </ButtonBase>
              ))}
            </Stack>
          )}
      </CardContent>
    </Card>
  )
}
