import { Chip } from '@mui/material'
import { useLanguage } from '../../../localization/useLanguage'
import { translate } from '../../../localization/translations'
import type { DomainType } from '../domainTypes'

const labels: Record<DomainType, string> = {
  subdomain: 'Platform subdomain',
  custom: 'Custom domain',
}

export function DomainTypeChip({ type }: { type: DomainType }) {
  const { language } = useLanguage()
  return <Chip size="small" variant="outlined" label={translate(labels[type], language)} />
}
