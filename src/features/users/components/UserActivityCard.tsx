import { Alert } from '@mui/material'
import { SectionCard } from '../../../components/common/SectionCard'

export function UserActivityCard() {
  return (
    <SectionCard title="Recent activity" subtitle="Activity and last-login data require a backend endpoint">
      <Alert severity="info">The current platform user API does not expose last login or user activity. No activity data is fabricated.</Alert>
    </SectionCard>
  )
}
