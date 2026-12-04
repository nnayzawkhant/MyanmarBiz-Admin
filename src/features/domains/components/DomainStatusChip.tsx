import { Chip } from '@mui/material'
import { useLanguage } from '../../../localization/useLanguage'
import { translate } from '../../../localization/translations'
import type { DomainStatus } from '../domainTypes'

const labels: Record<DomainStatus, string> = {
  pending: 'Pending',
  verification_required: 'Verification required',
  verified: 'Verified',
  active: 'Active',
  rejected: 'Rejected',
  suspended: 'Suspended',
}

const colors: Record<DomainStatus, 'warning' | 'info' | 'success' | 'error' | 'default'> = {
  pending: 'warning',
  verification_required: 'warning',
  verified: 'info',
  active: 'success',
  rejected: 'error',
  suspended: 'default',
}

export function DomainStatusChip({ status }: { status: DomainStatus }) {
  const { language } = useLanguage()
  return <Chip size="small" variant="outlined" color={colors[status]} label={translate(labels[status], language)} />
}
