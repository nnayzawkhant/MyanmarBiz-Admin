import { zodResolver } from '@hookform/resolvers/zod'
import { Alert, Autocomplete, Button, Grid, MenuItem, Stack, TextField, Typography } from '@mui/material'
import { Controller, useForm } from 'react-hook-form'
import { useSnackbar } from 'notistack'
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAppSelector } from '../../../app/hooks'
import { SectionCard } from '../../../components/common/SectionCard'
import { useGetShopsQuery } from '../../shops/shopApi'
import { canManageUser } from '../userSelectors'
import { useAssignUserRoleMutation, useGetPlatformRolesQuery } from '../userApi'
import { getUserApiError } from '../userErrors'
import { assignRoleSchema, roleRequiresShop, type AssignRoleValues } from '../userValidation'
import type { PlatformUser } from '../userTypes'

export function UserRolesCard({ user }: { user: PlatformUser }) {
  const navigate = useNavigate()
  const { enqueueSnackbar } = useSnackbar()
  const state = useAppSelector((current) => current)
  const mayAssign = canManageUser(state, 'platform.roles.manage')
  const mayViewShops = canManageUser(state, 'platform.shops.view')
  const [shopSearch, setShopSearch] = useState('')
  const [debouncedShopSearch, setDebouncedShopSearch] = useState('')
  const roleQuery = useGetPlatformRolesQuery({ page: 1, per_page: 100 }, { skip: !mayAssign })
  const [assignRole, assignState] = useAssignUserRoleMutation()
  const roles = roleQuery.data?.roles ?? []
  const { control, handleSubmit, watch, setValue, setError, clearErrors, reset, formState: { errors } } = useForm<AssignRoleValues>({
    resolver: zodResolver(assignRoleSchema),
    defaultValues: { role_id: 0, shop_id: null },
  })
  const roleId = watch('role_id')
  const selectedRole = roles.find((role) => role.id === roleId)
  const needsShop = selectedRole ? roleRequiresShop(selectedRole.slug) : false
  const { data: shopData, isFetching: shopsFetching, isError: shopsError } = useGetShopsQuery(
    { page: 1, per_page: 20, ...(debouncedShopSearch ? { search: debouncedShopSearch } : {}), sort: 'name' },
    { skip: !mayAssign || !needsShop || !mayViewShops },
  )
  const shops = shopData?.shops ?? []

  useEffect(() => {
    const timer = window.setTimeout(() => setDebouncedShopSearch(shopSearch.trim()), 350)
    return () => window.clearTimeout(timer)
  }, [shopSearch])

  const submit = async (values: AssignRoleValues) => {
    const role = roles.find(({ id }) => id === values.role_id)
    if (!role) {
      setError('role_id', { type: 'required', message: 'Select a role.' })
      return
    }
    if (roleRequiresShop(role.slug) && !values.shop_id) {
      setError('shop_id', { type: 'required', message: 'Select a shop for this role.' })
      return
    }

    try {
      await assignRole({
        userId: user.id,
        role_id: role.id,
        shop_id: roleRequiresShop(role.slug) ? values.shop_id : null,
      }).unwrap()
      enqueueSnackbar('Role assigned successfully.', { variant: 'success' })
      reset({ role_id: 0, shop_id: null })
    } catch (error) {
      const result = getUserApiError(error, 'Unable to assign this role.')
      if (result.status === 403) navigate('/errors/403', { replace: true })
      else if (result.status === 401) navigate('/login', { replace: true })
      else enqueueSnackbar(result.message, { variant: 'error' })
    }
  }

  return (
    <SectionCard title="Role assignments" subtitle="Existing assignments and the available role assignment operation">
      <Stack spacing={2}>
        {user.roles?.length
          ? <Stack direction="row" spacing={1} useFlexGap flexWrap="wrap">
            {user.roles.map((role, index) => (
              <Typography key={`${role.slug}-${role.shop_id ?? 'global'}-${index}`} component="span" variant="body2">
                {role.name}{role.shop_id === null ? ' · Global' : ` · Shop #${role.shop_id}`}
              </Typography>
            ))}
          </Stack>
          : <Typography variant="body2" color="text.secondary">No roles assigned.</Typography>}
        {!mayAssign
          ? <Typography variant="body2" color="text.secondary">Role assignment requires platform.roles.manage.</Typography>
          : roleQuery.isLoading
            ? <Typography variant="body2" color="text.secondary">Loading available roles…</Typography>
          : roleQuery.isError
            ? <Typography variant="body2" color="error">Unable to load assignable roles. Verify role-management access.</Typography>
            : (
              <Grid container spacing={1.5} component="form" onSubmit={(event) => void handleSubmit(submit)(event)}>
                <Grid size={{ xs: 12, md: 5 }}>
                  <Controller
                    name="role_id"
                    control={control}
                    render={({ field }) => (
                      <TextField
                        {...field}
                        select
                        fullWidth
                        label="Role"
                        value={field.value || ''}
                        error={Boolean(errors.role_id)}
                        helperText={errors.role_id?.message}
                        onChange={(event) => {
                          field.onChange(Number(event.target.value))
                          setValue('shop_id', null)
                          clearErrors('shop_id')
                        }}
                      >
                        {roles.map((role) => <MenuItem key={role.id} value={role.id}>{role.name}</MenuItem>)}
                      </TextField>
                    )}
                  />
                </Grid>
                {needsShop && (
                  <Grid size={{ xs: 12, md: 5 }}>
                    <Controller
                      name="shop_id"
                      control={control}
                      render={({ field }) => (
                        <Autocomplete
                          options={shops}
                          loading={shopsFetching}
                          getOptionLabel={(shop) => shop.name}
                          isOptionEqualToValue={(option, value) => option.id === value.id}
                          value={shops.find((shop) => shop.id === field.value) ?? null}
                          onChange={(_event, shop) => field.onChange(shop?.id ?? null)}
                          onInputChange={(_event, value) => setShopSearch(value)}
                          renderInput={(params) => (
                            <TextField
                              {...params}
                              label="Shop"
                              error={Boolean(errors.shop_id)}
                              helperText={errors.shop_id?.message}
                            />
                          )}
                        />
                      )}
                    />
                  </Grid>
                )}
                <Grid size={{ xs: 12, md: 2 }} display="flex" alignItems="center">
                  <Button type="submit" variant="contained" disabled={assignState.isLoading || roleQuery.isLoading || roles.length === 0 || (needsShop && !mayViewShops)} fullWidth>
                    Assign role
                  </Button>
                </Grid>
                <Grid size={{ xs: 12 }}>
                  <Typography variant="caption" color="text.secondary">
                    The current API adds an assignment; it does not support removing or replacing existing roles.
                  </Typography>
                </Grid>
                {needsShop && !mayViewShops && (
                  <Grid size={{ xs: 12 }}>
                    <Alert severity="warning">Shop-scoped role assignment also requires platform.shops.view to select a shop.</Alert>
                  </Grid>
                )}
                {needsShop && shopsError && (
                  <Grid size={{ xs: 12 }}>
                    <Alert severity="error">Unable to load shops for this role assignment.</Alert>
                  </Grid>
                )}
              </Grid>
            )}
      </Stack>
    </SectionCard>
  )
}
