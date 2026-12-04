import { Alert } from '@mui/material'
import { SectionCard } from '../../../components/common/SectionCard'

export function DnsInstructionsCard() {
  return (
    <SectionCard title="DNS instructions" subtitle="DNS proof values are not exposed in the platform API">
      <Alert severity="info">The API does not return DNS records or verification tokens for Platform Owner views. No DNS values are generated or inferred here.</Alert>
    </SectionCard>
  )
}
