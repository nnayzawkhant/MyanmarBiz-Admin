import { Chip } from '@mui/material'
import { useLanguage } from '../../localization/useLanguage'
import { translate } from '../../localization/translations'

type StatusTone = 'success' | 'warning' | 'error' | 'info' | 'default'

const toneByStatus: Record<string, StatusTone> = {
  active: 'success',
  approved: 'success',
  verified: 'success',
  paid: 'success',
  completed: 'success',
  delivered: 'success',
  activated: 'success',
  pending: 'warning',
  submitted: 'warning',
  confirmed: 'info',
  processing: 'info',
  ready_to_ship: 'info',
  shipping: 'info',
  suspended: 'error',
  rejected: 'error',
  failed: 'error',
  refunded: 'warning',
  returned: 'warning',
  past_due: 'warning',
  expired: 'default',
  cancelled: 'default',
  inactive: 'default',
}

interface StatusChipProps {
  status: string
  label?: string
}

export function StatusChip({ status, label }: StatusChipProps) {
  const { language } = useLanguage()
  const tone = toneByStatus[status.toLowerCase()] ?? 'default'
  const text = label ?? status.replaceAll('_', ' ')
  return <Chip size="small" color={tone} label={translate(text, language)} sx={{ textTransform: 'capitalize', fontWeight: 650 }} />
}
