import { Alert } from '@mui/material'
import { SectionCard } from '../../../components/common/SectionCard'

export function RoleUsersCard() {
  return (
    <SectionCard title="Assigned users" subtitle="User assignments are not included in the role API">
      <Alert severity="info">The backend does not expose a role-users endpoint or user counts. User assignments cannot be listed here.</Alert>
    </SectionCard>
  )
}
