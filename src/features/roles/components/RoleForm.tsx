import { zodResolver } from '@hookform/resolvers/zod'
import { Alert, Box, Button, Grid, Stack, Typography } from '@mui/material'
import { useEffect, useMemo } from 'react'
import { useForm } from 'react-hook-form'
import { useBlocker } from 'react-router-dom'
import { FormTextField } from '../../../components/forms/FormTextField'
import { ConfirmDialog } from '../../../components/feedback/ConfirmDialog'
import { SectionCard } from '../../../components/common/SectionCard'
import { useGetAllPermissionsQuery } from '../roleApi'
import type { Role } from '../roleTypes'
import { roleFormSchema, type RoleFormValues } from '../roleValidation'
import { PermissionTree } from './PermissionTree'
import type { RoleFieldErrors } from '../roleErrors'

interface RoleFormProps {
  role?: Role
  submitting: boolean
  apiError?: string | null
  fieldErrors?: RoleFieldErrors
  onSubmit: (values: RoleFormValues) => void
}

export function RoleForm({ role, submitting, apiError, fieldErrors, onSubmit }: RoleFormProps) {
  const creating = !role
  const permissionsQuery = useGetAllPermissionsQuery()
  const permissions = useMemo(() => permissionsQuery.data ?? [], [permissionsQuery.data])
  const { control, handleSubmit, reset, setError, setValue, watch, formState: { isDirty, errors } } = useForm<RoleFormValues>({
    resolver: zodResolver(roleFormSchema),
    mode: 'onTouched',
    defaultValues: {
      name: role?.name ?? '',
      slug: role?.slug ?? '',
      description: role?.description ?? '',
      permission_ids: [],
    },
  })
  const permissionIds = watch('permission_ids')
  const blocker = useBlocker(({ currentLocation, nextLocation }) =>
    isDirty && !submitting && currentLocation.pathname !== nextLocation.pathname,
  )

  useEffect(() => {
    if (!role || permissionsQuery.isLoading) return
    const assigned = new Set((role.permissions ?? []).map(({ slug }) => slug))
    reset({
      name: role.name,
      slug: role.slug,
      description: role.description ?? '',
      permission_ids: permissions.filter(({ slug }) => assigned.has(slug)).map(({ id }) => id),
    })
  }, [permissions, permissionsQuery.isLoading, reset, role])

  useEffect(() => {
    if (!fieldErrors) return
    for (const [field, message] of Object.entries(fieldErrors)) {
      if (message) setError(field as keyof RoleFormValues, { type: 'server', message })
    }
  }, [fieldErrors, setError])

  useEffect(() => {
    const beforeUnload = (event: BeforeUnloadEvent) => {
      if (!isDirty || submitting) return
      event.preventDefault()
    }
    window.addEventListener('beforeunload', beforeUnload)
    return () => window.removeEventListener('beforeunload', beforeUnload)
  }, [isDirty, submitting])

  return (
    <>
      <Box component="form" onSubmit={handleSubmit(onSubmit)} noValidate>
        <Stack spacing={2.5}>
          {apiError && <Alert severity="error">{apiError}</Alert>}
          <SectionCard title="Role information" subtitle="Role identifiers must follow the backend validation rules">
            <Grid container spacing={2}>
              <Grid size={{ xs: 12, md: 6 }}>
                <FormTextField control={control} name="name" label="Role name" required disabled={submitting} />
              </Grid>
              <Grid size={{ xs: 12, md: 6 }}>
                <FormTextField control={control} name="slug" label="Role code" required disabled={!creating || submitting} />
              </Grid>
              <Grid size={{ xs: 12 }}>
                <FormTextField control={control} name="description" label="Description" multiline rows={3} disabled={submitting} />
              </Grid>
              {!creating && (
                <Grid size={{ xs: 12 }}>
                  <Typography variant="caption" color="text.secondary">
                    Role codes are immutable through the existing API.
                  </Typography>
                </Grid>
              )}
            </Grid>
          </SectionCard>
          <SectionCard title="Permissions" subtitle="Choose the permission IDs to send when saving this role">
            {permissionsQuery.isLoading
              ? <Typography color="text.secondary">Loading permissions…</Typography>
              : permissionsQuery.isError
                ? <Alert severity="error">Unable to load permissions. Role creation and permission updates require this list.</Alert>
                : permissions.length === 0
                  ? <Typography color="text.secondary">No permissions are available.</Typography>
                  : <PermissionTree
                    permissions={permissions}
                    selectedIds={permissionIds}
                    disabled={submitting}
                    onChange={(ids) => setValue('permission_ids', ids, { shouldDirty: true, shouldValidate: true })}
                  />}
            {errors.permission_ids?.message && <Alert severity="error" sx={{ mt: 1 }}>{errors.permission_ids.message}</Alert>}
          </SectionCard>
          <Stack direction="row" justifyContent="flex-end">
            <Button type="submit" variant="contained" disabled={submitting || permissionsQuery.isLoading || permissionsQuery.isError}>
              {submitting ? 'Saving…' : creating ? 'Create role' : 'Save changes'}
            </Button>
          </Stack>
        </Stack>
      </Box>
      <ConfirmDialog
        open={blocker.state === 'blocked'}
        title="Discard unsaved changes?"
        description="Your role changes have not been saved. Leave this page and discard them?"
        confirmLabel="Discard changes"
        onClose={() => blocker.reset?.()}
        onConfirm={() => blocker.proceed?.()}
      />
    </>
  )
}
