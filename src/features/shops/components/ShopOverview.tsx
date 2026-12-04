import { Avatar, Box, Card, CardContent, Divider, Grid, Stack, Typography } from '@mui/material'
import { StatusChip } from '../../../components/tables/StatusChip'
import { EmptyState } from '../../../components/common/EmptyState'
import type { Shop } from '../shopTypes'
import { formatDateTime } from '../../../utils/formatters'

interface ShopOverviewProps {
  shop: Shop
}

function InfoRow({ label, value }: { label: string; value: string | null | undefined }) {
  return (
    <Stack direction={{ xs: 'column', sm: 'row' }} spacing={{ xs: 0.25, sm: 2 }} sx={{ py: 1.25 }}>
      <Typography variant="body2" color="text.secondary" sx={{ width: { sm: 150 }, flexShrink: 0 }}>{label}</Typography>
      <Typography variant="body2" sx={{ overflowWrap: 'anywhere' }}>{value || 'Not provided'}</Typography>
    </Stack>
  )
}

export function ShopOverview({ shop }: ShopOverviewProps) {
  const address = [shop.address, shop.township, shop.city, shop.state, shop.country].filter(Boolean).join(', ')

  return (
    <Stack spacing={2.5}>
      <Card>
        <CardContent sx={{ p: { xs: 2.5, sm: 3 } }}>
          <Stack direction="row" spacing={2} alignItems="center">
            <Avatar sx={{ width: 58, height: 58, bgcolor: 'primary.light', color: 'primary.main', fontSize: 20 }}>
              {shop.name.trim().split(/\s+/).slice(0, 2).map((part) => part.charAt(0)).join('').toUpperCase()}
            </Avatar>
            <Box minWidth={0} flex={1}>
              <Typography variant="h4" sx={{ overflowWrap: 'anywhere' }}>{shop.name}</Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                {shop.code} · {shop.slug}
              </Typography>
            </Box>
            <StatusChip status={shop.status} />
          </Stack>
        </CardContent>
      </Card>
      <Grid container spacing={2.5}>
        <Grid size={{ xs: 12, md: 7 }}>
          <Card sx={{ height: '100%' }}>
            <CardContent sx={{ p: { xs: 2.5, sm: 3 } }}>
              <Typography variant="h5" sx={{ mb: 1 }}>Shop information</Typography>
              <InfoRow label="Primary domain" value={shop.primary_domain} />
              <Divider />
              <InfoRow label="Phone" value={shop.phone} />
              <Divider />
              <InfoRow label="Email" value={shop.email} />
              <Divider />
              <InfoRow label="Address" value={address} />
              <Divider />
              <InfoRow label="Description" value={shop.description} />
            </CardContent>
          </Card>
        </Grid>
        <Grid size={{ xs: 12, md: 5 }}>
          <Card sx={{ height: '100%' }}>
            <CardContent sx={{ p: { xs: 2.5, sm: 3 } }}>
              <Typography variant="h5" sx={{ mb: 1 }}>Platform details</Typography>
              <InfoRow label="Shop code" value={shop.code} />
              <Divider />
              <InfoRow label="URL slug" value={shop.slug} />
              <Divider />
              <InfoRow label="Country" value={shop.country} />
              <Divider />
              <InfoRow label="Timezone" value={shop.timezone} />
              <Divider />
              <InfoRow label="Currency" value={shop.currency} />
              <Divider />
              <InfoRow label="Created" value={formatDateTime(shop.created_at)} />
              <Divider />
              <InfoRow label="Updated" value={formatDateTime(shop.updated_at)} />
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Stack>
  )
}

export function ShopOwnerCard({ shop }: ShopOverviewProps) {
  if (!shop.owner) {
    return (
      <Card>
        <CardContent>
          <EmptyState
            title="Owner details unavailable"
            description="The current shop detail API response does not include the owner or owner ID. The backend must expose owner information to show it here."
          />
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardContent sx={{ p: { xs: 2.5, sm: 3 } }}>
        <Typography variant="h5" sx={{ mb: 2 }}>Shop owner</Typography>
        <InfoRow label="Name" value={shop.owner.name} />
        <Divider />
        <InfoRow label="Email" value={shop.owner.email} />
        <Divider />
        <InfoRow label="Phone" value={shop.owner.phone} />
        <Divider />
        <InfoRow label="Account status" value={shop.owner.status} />
        <Divider />
        <InfoRow label="Joined" value={formatDateTime(shop.owner.joined_at)} />
      </CardContent>
    </Card>
  )
}
