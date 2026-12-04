import { Grid, Stack, Typography } from '@mui/material'
import { SectionCard } from '../../../components/common/SectionCard'
import { RoleStatusChip } from './RoleStatusChip'
import type { Role } from '../roleTypes'

function Detail({ label, value }: { label: string; value: string }) {
  return <Stack spacing={0.4}><Typography variant="caption" color="text.secondary">{label}</Typography><Typography>{value}</Typography></Stack>
}

export function RoleOverview({ role }: { role: Role }) {
  const protectedRole = ['platform-owner', 'shop-owner', 'customer'].includes(role.slug)
  return (
    <SectionCard title="Role overview" subtitle="Role information returned by the Platform API">
      <Grid container spacing={2.5}>
        <Grid size={{ xs: 12, sm: 6, md: 4 }}><Detail label="Name" value={role.name} /></Grid>
        <Grid size={{ xs: 12, sm: 6, md: 4 }}><Detail label="Code" value={role.slug} /></Grid>
        <Grid size={{ xs: 12, sm: 6, md: 4 }}><Detail label="Description" value={role.description || '—'} /></Grid>
        <Grid size={{ xs: 12, sm: 6, md: 4 }}><Detail label="Permission count" value={String(role.permissions?.length ?? role.permission_ids?.length ?? 'Not provided')} /></Grid>
        <Grid size={{ xs: 12, sm: 6, md: 4 }}><Stack spacing={0.75}><Typography variant="caption" color="text.secondary">Protection</Typography>{protectedRole ? <RoleStatusChip /> : <Typography>Standard role</Typography>}</Stack></Grid>
        <Grid size={{ xs: 12, sm: 6, md: 4 }}><Stack spacing={0.75}><Typography variant="caption" color="text.secondary">Status</Typography><RoleStatusChip /></Stack></Grid>
      </Grid>
    </SectionCard>
  )
}
