import { useState } from 'react'
import { Button } from '@mui/material'
import ArrowBackOutlinedIcon from '@mui/icons-material/ArrowBackOutlined'
import { Navigate, useNavigate } from 'react-router-dom'
import { useSnackbar } from 'notistack'
import { PageContainer } from '../../components/common/PageContainer'
import { PageHeader } from '../../components/common/PageHeader'
import { useAppSelector } from '../../app/hooks'
import { canManageRole } from '../../features/roles/roleSelectors'
import { RoleForm } from '../../features/roles/components/RoleForm'
import { useCreateRoleMutation } from '../../features/roles/roleApi'
import { getRoleMutationError, type RoleFieldErrors } from '../../features/roles/roleErrors'
import type { RoleFormValues } from '../../features/roles/roleValidation'

export function RoleCreatePage() {
  const navigate = useNavigate()
  const { enqueueSnackbar } = useSnackbar()
  const state = useAppSelector((current) => current)
  const [createRole, { isLoading }] = useCreateRoleMutation()
  const [apiError, setApiError] = useState<string | null>(null)
  const [fieldErrors, setFieldErrors] = useState<RoleFieldErrors>()

  if (!canManageRole(state, 'platform.roles.manage')) return <Navigate to="/errors/403" replace />

  const submit = async (values: RoleFormValues) => {
    setApiError(null)
    setFieldErrors(undefined)
    try {
      const role = await createRole({
        name: values.name.trim(),
        slug: values.slug.trim(),
        description: values.description.trim() || null,
        permission_ids: values.permission_ids,
      }).unwrap()
      enqueueSnackbar('Role created successfully.', { variant: 'success' })
      navigate(`/roles/${role.id}`, { replace: true })
    } catch (error) {
      const result = getRoleMutationError(error)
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
        title="Create role"
        description="Define a role and select its permissions."
        breadcrumbs={[{ label: 'Dashboard', to: '/dashboard' }, { label: 'Roles & Permissions', to: '/roles' }, { label: 'Create role' }]}
        action={<Button startIcon={<ArrowBackOutlinedIcon />} onClick={() => navigate('/roles')}>Back to roles</Button>}
      />
      <RoleForm submitting={isLoading} apiError={apiError} fieldErrors={fieldErrors} onSubmit={(values) => void submit(values)} />
    </PageContainer>
  )
}
