import { useState } from 'react'
import { Button } from '@mui/material'
import ArrowBackOutlinedIcon from '@mui/icons-material/ArrowBackOutlined'
import { Navigate, useNavigate } from 'react-router-dom'
import { useSnackbar } from 'notistack'
import { PageContainer } from '../../components/common/PageContainer'
import { PageHeader } from '../../components/common/PageHeader'
import { useAppSelector } from '../../app/hooks'
import { canManageDomain } from '../../features/domains/domainSelectors'
import { DomainForm } from '../../features/domains/components/DomainForm'
import { useProvisionSubdomainMutation } from '../../features/domains/domainApi'
import { getDomainApiError, type DomainFieldErrors } from '../../features/domains/domainErrors'
import type { DomainFormValues } from '../../features/domains/domainValidation'

export function DomainCreatePage() {
  const navigate = useNavigate()
  const { enqueueSnackbar } = useSnackbar()
  const state = useAppSelector((current) => current)
  const [provision, mutation] = useProvisionSubdomainMutation()
  const [apiError, setApiError] = useState<string | null>(null)
  const [fieldErrors, setFieldErrors] = useState<DomainFieldErrors>()

  if (!canManageDomain(state)) return <Navigate to="/errors/403" replace />

  const submit = async (values: DomainFormValues) => {
    setApiError(null)
    setFieldErrors(undefined)
    try {
      const domain = await provision({
        shopId: values.shop_id,
        label: values.label.trim(),
        is_primary: values.is_primary,
      }).unwrap()
      enqueueSnackbar('Platform subdomain provisioned successfully.', { variant: 'success' })
      navigate(`/domains/${domain.id}`, { replace: true })
    } catch (error) {
      const result = getDomainApiError(error, 'Unable to provision this subdomain.')
      if (result.status === 403) navigate('/errors/403', { replace: true })
      else if (result.status === 401) navigate('/login', { replace: true })
      else {
        setApiError(result.message)
        setFieldErrors(result.fieldErrors)
      }
    }
  }

  return (
    <PageContainer>
      <PageHeader
        title="Add Domain"
        description="Provision a MyanmarBiz platform subdomain for a shop."
        breadcrumbs={[{ label: 'Dashboard', to: '/dashboard' }, { label: 'Domains', to: '/domains' }, { label: 'Add domain' }]}
        action={<Button startIcon={<ArrowBackOutlinedIcon />} onClick={() => navigate('/domains')}>Back to domains</Button>}
      />
      <DomainForm submitting={mutation.isLoading} apiError={apiError} fieldErrors={fieldErrors} onSubmit={(values) => void submit(values)} />
    </PageContainer>
  )
}
