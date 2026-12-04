import { useState } from 'react'
import { Alert, Button } from '@mui/material'
import ArrowBackOutlinedIcon from '@mui/icons-material/ArrowBackOutlined'
import { Navigate, useNavigate, useParams } from 'react-router-dom'
import { useSnackbar } from 'notistack'
import { PageContainer } from '../../components/common/PageContainer'
import { PageHeader } from '../../components/common/PageHeader'
import { ErrorState } from '../../components/feedback/ErrorState'
import { PageLoader } from '../../components/feedback/PageLoader'
import { useAppSelector } from '../../app/hooks'
import { canManageRole, isRoleReadOnly } from '../../features/roles/roleSelectors'
import { useGetRoleQuery, useUpdateRoleMutation } from '../../features/roles/roleApi'
import { RoleForm } from '../../features/roles/components/RoleForm'
import { getRoleMutationError, type RoleFieldErrors } from '../../features/roles/roleErrors'
import type { RoleFormValues } from '../../features/roles/roleValidation'

function isHttpError(error: unknown, status: number): boolean {
  return typeof error === 'object' && error !== null && 'status' in error && error.status === status
}

export function RoleEditPage() {
  const navigate = useNavigate()
  const { roleId: rawId } = useParams()
  const id = Number(rawId)
  const { enqueueSnackbar } = useSnackbar()
  const state = useAppSelector((current) => current)
  const allowed = canManageRole(state, 'platform.roles.manage')
  const roleQuery = useGetRoleQuery(id, { skip: !allowed || !Number.isInteger(id) || id < 1 })
  const [updateRole, { isLoading }] = useUpdateRoleMutation()
  const [apiError, setApiError] = useState<string | null>(null)
  const [fieldErrors, setFieldErrors] = useState<RoleFieldErrors>()

  if (!allowed) return <Navigate to="/errors/403" replace />
  if (!Number.isInteger(id) || id < 1) return <Navigate to="/errors/404" replace />
  if (roleQuery.isLoading) return <PageLoader />
  if (roleQuery.isError && isHttpError(roleQuery.error, 403)) return <Navigate to="/errors/403" replace />
  if (roleQuery.isError && isHttpError(roleQuery.error, 404)) return <Navigate to="/errors/404" replace />
  if (roleQuery.isError || !roleQuery.data) return <ErrorState title="Role unavailable" message="Unable to load this role." onRetry={() => void roleQuery.refetch()} />

  const role = roleQuery.data
  if (isRoleReadOnly(role.slug)) return <Navigate to={`/roles/${role.id}`} replace />

  const submit = async (values: RoleFormValues) => {
    setApiError(null)
    setFieldErrors(undefined)
    try {
      await updateRole({
        id: role.id,
        name: values.name.trim(),
        description: values.description.trim() || null,
        permission_ids: values.permission_ids,
      }).unwrap()
      enqueueSnackbar('Role updated successfully.', { variant: 'success' })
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
        title={`Edit ${role.name}`}
        description="Update role details and permissions."
        breadcrumbs={[{ label: 'Dashboard', to: '/dashboard' }, { label: 'Roles & Permissions', to: '/roles' }, { label: role.name, to: `/roles/${role.id}` }, { label: 'Edit' }]}
        action={<Button startIcon={<ArrowBackOutlinedIcon />} onClick={() => navigate(`/roles/${role.id}`)}>Back to role</Button>}
      />
      {roleQuery.isFetching && <Alert severity="info" sx={{ mb: 2 }}>Refreshing role…</Alert>}
      <RoleForm role={role} submitting={isLoading} apiError={apiError} fieldErrors={fieldErrors} onSubmit={(values) => void submit(values)} />
    </PageContainer>
  )
}
