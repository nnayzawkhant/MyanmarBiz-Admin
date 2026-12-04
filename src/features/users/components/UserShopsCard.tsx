import { Chip, Stack, Typography } from '@mui/material'
import { SectionCard } from '../../../components/common/SectionCard'
import type { UserShopSummary } from '../userTypes'

export function UserShopsCard({ shops }: { shops?: UserShopSummary[] }) {
  return (
    <SectionCard title="Owned shops" subtitle="Shop ownership included in the platform user list response">
      {shops?.length
        ? <Stack direction="row" spacing={1} useFlexGap flexWrap="wrap">{shops.map((shop) => <Chip key={shop.id} label={shop.name} variant="outlined" />)}</Stack>
        : <Typography color="text.secondary" variant="body2">No owned shops are included in this user detail response.</Typography>}
    </SectionCard>
  )
}
