import { Alert, Button, Stack } from '@mui/material'
import { useSnackbar } from 'notistack'
import { useNavigate } from 'react-router-dom'
import { ConfirmDialog } from '../../../components/feedback/ConfirmDialog'
import { SectionCard } from '../../../components/common/SectionCard'
import { useAppSelector } from '../../../app/hooks'
import { canManageDomain } from '../domainSelectors'
import { useUpdateDomainMutation } from '../domainApi'
import { getDomainApiError } from '../domainErrors'
import type { ShopDomain } from '../domainTypes'
import { useState } from 'react'

export function PrimaryDomainCard({ domain }: { domain: ShopDomain }) {
  const navigate = useNavigate()
  const { enqueueSnackbar } = useSnackbar()
  const state = useAppSelector((current) => current)
  const allowed = canManageDomain(state)
  const [open, setOpen] = useState(false)
  const [approve, mutation] = useUpdateDomainMutation()

  const setPrimary = async () => {
    try {
      await approve({ id: domain.id, action: 'approve', is_primary: true }).unwrap()
      enqueueSnackbar('Domain approved and set as primary.', { variant: 'success' })
      setOpen(false)
    } catch (error) {
      const apiError = getDomainApiError(error, 'Unable to set this domain as primary.')
      if (apiError.status === 403) navigate('/errors/403', { replace: true })
      else if (apiError.status === 401) navigate('/login', { replace: true })
      else enqueueSnackbar(apiError.message, { variant: 'error' })
    }
  }

  return (
    <SectionCard title="Primary domain" subtitle="Primary domain changes are only supported as part of approving a verified domain">
      <Stack spacing={1.5}>
        {domain.is_primary
          ? <Alert severity="success">{domain.domain} is the primary domain reported by the backend.</Alert>
          : <Alert severity="info">A separate set-primary endpoint is unavailable. The backend accepts is_primary while approving a verified domain and validates shop ownership.</Alert>}
        {!domain.is_primary && domain.status === 'verified' && allowed && (
          <Button variant="outlined" sx={{ alignSelf: 'flex-start' }} onClick={() => setOpen(true)}>
            Approve and set primary
          </Button>
        )}
      </Stack>
      <ConfirmDialog
        open={open}
        title="Approve and set as primary?"
        description={`The backend will approve ${domain.domain}, activate it, and set it as this shop's primary domain.`}
        confirmLabel="Approve and set primary"
        loading={mutation.isLoading}
        onClose={() => setOpen(false)}
        onConfirm={() => void setPrimary()}
      />
    </SectionCard>
  )
}
