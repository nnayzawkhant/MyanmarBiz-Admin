import { Alert } from '@mui/material'
import { SectionCard } from '../../../components/common/SectionCard'
import type { ShopDomain } from '../domainTypes'

export function DomainVerificationCard({ domain }: { domain: ShopDomain }) {
  return (
    <SectionCard title="Ownership verification" subtitle="Verification status comes from the backend domain lifecycle">
      {domain.status === 'verified' || domain.status === 'active'
        ? <Alert severity="success">{domain.status === 'verified' ? 'The backend reports this domain as verified and awaiting approval.' : 'The backend reports this domain as active.'}</Alert>
        : <Alert severity="info">The Platform Owner API does not expose a verification action or verification reason. Custom-domain ownership verification is performed through the shop domain workflow.</Alert>}
    </SectionCard>
  )
}
