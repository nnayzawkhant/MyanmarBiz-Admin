import { Alert, Button, Stack, Typography } from '@mui/material'
import { useEffect, useMemo, useState } from 'react'
import { useSnackbar } from 'notistack'
import { useBlocker, useNavigate } from 'react-router-dom'
import { SectionCard } from '../../../components/common/SectionCard'
import { ConfirmDialog } from '../../../components/feedback/ConfirmDialog'
import { useGetAllPermissionsQuery, useSaveRolePermissionsMutation } from '../roleApi'
import { isRoleReadOnly } from '../roleSelectors'
import type { Role } from '../roleTypes'
import { PermissionTree } from './PermissionTree'

export function RolePermissionsCard({ role }: { role: Role }) {
  const navigate = useNavigate()
  const { enqueueSnackbar } = useSnackbar()
  const permissionsQuery = useGetAllPermissionsQuery()
  const permissions = useMemo(() => permissionsQuery.data ?? [], [permissionsQuery.data])
  const serverIds = useMemo(
    () => {
      const assignedSlugs = new Set((role.permissions ?? []).map(({ slug }) => slug))
      return permissions.filter(({ slug }) => assignedSlugs.has(slug)).map(({ id }) => id)
    },
    [permissions, role.permissions],
  )
  const [draft, setDraft] = useState<{ roleId: number; permissionIds: number[] } | null>(null)
  const [savePermissions, saveState] = useSaveRolePermissionsMutation()
  const readOnly = isRoleReadOnly(role.slug)
  const selectedIds = draft?.roleId === role.id ? draft.permissionIds : serverIds
  const isDirty = selectedIds.length !== serverIds.length || selectedIds.some((id) => !serverIds.includes(id))
  const blocker = useBlocker(({ currentLocation, nextLocation }) =>
    isDirty && !saveState.isLoading && currentLocation.pathname !== nextLocation.pathname,
  )

  useEffect(() => {
    const beforeUnload = (event: BeforeUnloadEvent) => {
      if (!isDirty || saveState.isLoading) return
      event.preventDefault()
    }
    window.addEventListener('beforeunload', beforeUnload)
    return () => window.removeEventListener('beforeunload', beforeUnload)
  }, [isDirty, saveState.isLoading])

  const save = async () => {
    try {
      await savePermissions({ id: role.id, permission_ids: selectedIds }).unwrap()
      setDraft({ roleId: role.id, permissionIds: selectedIds })
      enqueueSnackbar('Role permissions updated successfully.', { variant: 'success' })
    } catch (error) {
      if (typeof error === 'object' && error !== null && 'status' in error && error.status === 403) {
        navigate('/errors/403', { replace: true })
      } else if (typeof error === 'object' && error !== null && 'status' in error && error.status === 401) {
        navigate('/login', { replace: true })
      } else {
        const message = typeof error === 'object' && error !== null && 'data' in error &&
          typeof error.data === 'object' && error.data !== null && 'message' in error.data &&
          typeof error.data.message === 'string'
          ? error.data.message
          : 'Unable to save role permissions.'
        enqueueSnackbar(message, { variant: 'error' })
      }
    }
  }

  return (
    <SectionCard title="Permissions" subtitle="Select the permissions assigned to this role">
      <Stack spacing={2}>
        {readOnly && <Alert severity="warning">The backend protects the Platform Owner role from modification.</Alert>}
        {permissionsQuery.isError
          ? <Alert severity="error">Permissions could not be loaded. Check role-management access and retry.</Alert>
          : permissionsQuery.isLoading
            ? <Typography color="text.secondary">Loading permissions…</Typography>
            : permissions.length === 0
              ? <Typography color="text.secondary">No permissions are available.</Typography>
              : (
                <>
                  {!readOnly && <Alert severity="info">The backend prevents assigning platform permissions to non-Platform Owner roles.</Alert>}
                  <PermissionTree
                    permissions={permissions}
                    selectedIds={selectedIds}
                    disabled={readOnly}
                    onChange={(permissionIds) => setDraft({ roleId: role.id, permissionIds })}
                  />
                  {!readOnly && (
                    <Stack direction="row" justifyContent="flex-end">
                      <Button variant="contained" disabled={saveState.isLoading || !isDirty} onClick={() => void save()}>
                        {saveState.isLoading ? 'Saving…' : 'Save permissions'}
                      </Button>
                    </Stack>
                  )}
                </>
              )}
      </Stack>
      <ConfirmDialog
        open={blocker.state === 'blocked'}
        title="Discard permission changes?"
        description="Your permission selection has not been saved. Leave this page and discard it?"
        confirmLabel="Discard changes"
        onClose={() => blocker.reset?.()}
        onConfirm={() => blocker.proceed?.()}
      />
    </SectionCard>
  )
}
