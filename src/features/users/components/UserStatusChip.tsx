import { Chip } from '@mui/material'
import { useLanguage } from '../../../localization/useLanguage'
import { translate } from '../../../localization/translations'
import type { UserStatus } from '../userTypes'

const labels: Record<UserStatus, string> = {
  active: 'Active',
  pending: 'Pending',
  suspended: 'Suspended',
  disabled: 'Disabled',
}

const colors: Record<UserStatus, 'success' | 'warning' | 'error' | 'default'> = {
  active: 'success',
  pending: 'warning',
  suspended: 'error',
  disabled: 'default',
}

export function UserStatusChip({ status }: { status: UserStatus }) {
  const { language } = useLanguage()
  return <Chip size="small" label={translate(labels[status], language)} color={colors[status]} variant="outlined" />
}
