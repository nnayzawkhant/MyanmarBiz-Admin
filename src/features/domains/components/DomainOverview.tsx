import { Grid, Stack, Typography } from '@mui/material'
import { SectionCard } from '../../../components/common/SectionCard'
import { formatDateTime } from '../../../utils/formatters'
import type { ShopDomain } from '../domainTypes'
import { DomainStatusChip } from './DomainStatusChip'
import { DomainTypeChip } from './DomainTypeChip'

function Info({ label, children }: { label: string; children: React.ReactNode }) {
  return <Stack spacing={0.5}><Typography variant="caption" color="text.secondary">{label}</Typography>{children}</Stack>
}

export function DomainOverview({ domain }: { domain: ShopDomain }) {
  return (
    <SectionCard title="Domain overview" subtitle="Domain fields exposed by the Platform API">
      <Grid container spacing={2.5}>
        <Grid size={{ xs: 12, sm: 6, md: 4 }}><Info label="Domain"><Typography fontWeight={650} sx={{ overflowWrap: 'anywhere' }}>{domain.domain}</Typography></Info></Grid>
        <Grid size={{ xs: 12, sm: 6, md: 4 }}><Info label="Type"><DomainTypeChip type={domain.type} /></Info></Grid>
        <Grid size={{ xs: 12, sm: 6, md: 4 }}><Info label="Status"><DomainStatusChip status={domain.status} /></Info></Grid>
        <Grid size={{ xs: 12, sm: 6, md: 4 }}><Info label="Primary"><Typography>{domain.is_primary ? 'Yes' : 'No'}</Typography></Info></Grid>
        <Grid size={{ xs: 12, sm: 6, md: 4 }}><Info label="Verified at"><Typography>{formatDateTime(domain.verified_at)}</Typography></Info></Grid>
        <Grid size={{ xs: 12, sm: 6, md: 4 }}><Info label="Activated at"><Typography>{formatDateTime(domain.activated_at)}</Typography></Info></Grid>
        <Grid size={{ xs: 12, sm: 6, md: 4 }}><Info label="Created at"><Typography>{formatDateTime(domain.created_at)}</Typography></Info></Grid>
      </Grid>
    </SectionCard>
  )
}
