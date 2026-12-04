import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useSnackbar } from 'notistack'
import { ConfirmDialog } from '../../../components/feedback/ConfirmDialog'
import { useDeleteRoleMutation } from '../roleApi'
import type { Role } from '../roleTypes'

export function RoleDeleteDialog({ role, onClose }: { role: Role | null; onClose: () => void }) {
  const navigate = useNavigate()
  const { enqueueSnackbar } = useSnackbar()
  const [deleteRole, { isLoading }] = useDeleteRoleMutation()
  const [errorMessage, setErrorMessage] = useState('')

  const confirm = async () => {
    if (!role) return
    setErrorMessage('')
    try {
      await deleteRole(role.id).unwrap()
      enqueueSnackbar('Role deleted successfully.', { variant: 'success' })
      onClose()
      navigate('/roles', { replace: true })
    } catch (error) {
      if (typeof error === 'object' && error !== null && 'status' in error && error.status === 403) {
        navigate('/errors/403', { replace: true })
        return
      }
      if (typeof error === 'object' && error !== null && 'status' in error && error.status === 401) {
        navigate('/login', { replace: true })
        return
      }
      const message = typeof error === 'object' && error !== null && 'data' in error &&
        typeof error.data === 'object' && error.data !== null && 'message' in error.data &&
        typeof error.data.message === 'string'
        ? error.data.message
        : 'Unable to delete this role.'
      setErrorMessage(message)
    }
  }

  return (
    <ConfirmDialog
      open={Boolean(role)}
      title={`Delete ${role?.name ?? 'role'}?`}
      description={errorMessage || 'This action cannot be undone. Roles assigned to users or protected by the platform cannot be deleted.'}
      confirmLabel="Delete role"
      loading={isLoading}
      onClose={onClose}
      onConfirm={() => void confirm()}
    />
  )
}
