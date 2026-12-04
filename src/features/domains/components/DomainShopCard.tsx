import { Grid, Stack, Typography } from '@mui/material'
import { SectionCard } from '../../../components/common/SectionCard'
import type { DomainShopSummary } from '../domainTypes'

export function DomainShopCard({ shop }: { shop: DomainShopSummary }) {
  return (
    <SectionCard title="Shop" subtitle="Shop summary included with the domain response">
      <Grid container spacing={2}>
        <Grid size={{ xs: 12, sm: 4 }}><Stack spacing={0.5}><Typography variant="caption" color="text.secondary">Name</Typography><Typography>{shop.name}</Typography></Stack></Grid>
        <Grid size={{ xs: 12, sm: 4 }}><Stack spacing={0.5}><Typography variant="caption" color="text.secondary">Code</Typography><Typography>{shop.code}</Typography></Stack></Grid>
        <Grid size={{ xs: 12, sm: 4 }}><Stack spacing={0.5}><Typography variant="caption" color="text.secondary">Status</Typography><Typography>{shop.status}</Typography></Stack></Grid>
      </Grid>
    </SectionCard>
  )
}
