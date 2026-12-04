import { Box, Grid, Stack, Typography } from '@mui/material'
import type { ReactNode } from 'react'
import { SectionCard } from '../../../components/common/SectionCard'
import { formatDate } from '../../../utils/formatters'
import type { PlatformUser } from '../userTypes'
import { UserRoleChip } from './UserRoleChip'
import { UserStatusChip } from './UserStatusChip'

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <Box>
      <Typography variant="caption" color="text.secondary">{label}</Typography>
      <Box mt={0.35}>{children}</Box>
    </Box>
  )
}

export function UserOverview({ user }: { user: PlatformUser }) {
  return (
    <SectionCard title="Account information" subtitle="Details provided by the Platform User API">
      <Grid container spacing={2.5}>
        <Grid size={{ xs: 12, sm: 6, md: 4 }}><Field label="Full name"><Typography>{user.name}</Typography></Field></Grid>
        <Grid size={{ xs: 12, sm: 6, md: 4 }}><Field label="Email"><Typography>{user.email}</Typography></Field></Grid>
        <Grid size={{ xs: 12, sm: 6, md: 4 }}><Field label="Phone"><Typography>{user.phone || 'Not provided'}</Typography></Field></Grid>
        <Grid size={{ xs: 12, sm: 6, md: 4 }}><Field label="Status"><UserStatusChip status={user.status} /></Field></Grid>
        <Grid size={{ xs: 12, sm: 6, md: 4 }}><Field label="Created"><Typography>{formatDate(user.created_at)}</Typography></Field></Grid>
        <Grid size={{ xs: 12 }}><Field label="Roles"><Stack><UserRoleChip roles={user.roles ?? []} /></Stack></Field></Grid>
      </Grid>
    </SectionCard>
  )
}
