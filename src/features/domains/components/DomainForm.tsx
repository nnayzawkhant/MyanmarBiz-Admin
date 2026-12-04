import { zodResolver } from '@hookform/resolvers/zod'
import { Autocomplete, Box, Button, Checkbox, CircularProgress, FormControlLabel, Grid, Stack, TextField, Typography } from '@mui/material'
import { Controller, useForm } from 'react-hook-form'
import { useEffect, useState } from 'react'
import { SectionCard } from '../../../components/common/SectionCard'
import { useGetShopsQuery } from '../../shops/shopApi'
import { domainFormSchema, type DomainFormValues } from '../domainValidation'
import type { DomainFieldErrors } from '../domainErrors'

interface DomainFormProps {
  submitting: boolean
  apiError?: string | null
  fieldErrors?: DomainFieldErrors
  onSubmit: (values: DomainFormValues) => void
}

export function DomainForm({ submitting, apiError, fieldErrors, onSubmit }: DomainFormProps) {
  const [shopSearch, setShopSearch] = useState('')
  const [debouncedShopSearch, setDebouncedShopSearch] = useState('')
  const { data, isFetching, isError } = useGetShopsQuery({
    page: 1,
    per_page: 20,
    ...(debouncedShopSearch ? { search: debouncedShopSearch } : {}),
    sort: 'name',
  })
  const shops = data?.shops ?? []
  const { control, handleSubmit, setError, watch } = useForm<DomainFormValues>({
    resolver: zodResolver(domainFormSchema),
    mode: 'onTouched',
    defaultValues: { shop_id: 0, label: '', is_primary: false },
  })
  const shopId = watch('shop_id')

  useEffect(() => {
    const timer = window.setTimeout(() => setDebouncedShopSearch(shopSearch.trim()), 350)
    return () => window.clearTimeout(timer)
  }, [shopSearch])

  useEffect(() => {
    if (!fieldErrors) return
    for (const [field, message] of Object.entries(fieldErrors)) {
      if (message) setError(field as keyof DomainFormValues, { type: 'server', message })
    }
  }, [fieldErrors, setError])

  return (
    <Box component="form" onSubmit={handleSubmit(onSubmit)} noValidate>
      <Stack spacing={2.5}>
        {apiError && <Typography role="alert" color="error">{apiError}</Typography>}
        <SectionCard title="Platform subdomain" subtitle="Provision a platform subdomain for a shop. Custom-domain submissions are initiated by the shop through its own API.">
          <Grid container spacing={2}>
            <Grid size={{ xs: 12 }}>
              <Controller
                name="shop_id"
                control={control}
                render={({ field, fieldState }) => (
                  <Autocomplete
                    options={shops}
                    loading={isFetching}
                    getOptionLabel={(shop) => `${shop.name} · ${shop.code}`}
                    isOptionEqualToValue={(option, value) => option.id === value.id}
                    value={shops.find((shop) => shop.id === field.value) ?? null}
                    onChange={(_event, shop) => field.onChange(shop?.id ?? 0)}
                    onInputChange={(_event, value, reason) => {
                      if (reason === 'input') setShopSearch(value)
                      if (reason === 'clear') setShopSearch('')
                    }}
                    noOptionsText={debouncedShopSearch ? 'No matching shops.' : 'No shops available.'}
                    renderInput={(params) => (
                      <TextField
                        {...params}
                        label="Shop"
                        required
                        error={Boolean(fieldState.error) || isError}
                        helperText={fieldState.error?.message ?? (isError ? 'Unable to load shops.' : 'Search by shop name or code.')}
                        inputRef={field.ref}
                        onBlur={field.onBlur}
                        InputProps={{
                          ...params.InputProps,
                          endAdornment: (
                            <>
                              {isFetching ? <CircularProgress color="inherit" size={18} /> : null}
                              {params.InputProps.endAdornment}
                            </>
                          ),
                        }}
                      />
                    )}
                  />
                )}
              />
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <Controller
                name="label"
                control={control}
                render={({ field, fieldState }) => (
                  <TextField
                    {...field}
                    fullWidth
                    required
                    label="Subdomain label"
                    placeholder="store-name"
                    disabled={submitting}
                    error={Boolean(fieldState.error)}
                    helperText={fieldState.error?.message ?? 'Lowercase letters, digits and internal hyphens; the platform suffix is assigned by the server.'}
                    inputProps={{ autoCapitalize: 'none', spellCheck: false }}
                  />
                )}
              />
            </Grid>
            <Grid size={{ xs: 12, md: 6 }} display="flex" alignItems="center">
              <Controller
                name="is_primary"
                control={control}
                render={({ field }) => (
                  <FormControlLabel
                    control={<Checkbox checked={field.value} onChange={field.onChange} disabled={submitting || !shopId} />}
                    label="Set as the shop's primary domain"
                  />
                )}
              />
            </Grid>
            <Grid size={{ xs: 12 }}>
              <Typography variant="caption" color="text.secondary">
                The backend creates platform subdomains as active. Domain uniqueness and shop ownership are verified by the API.
              </Typography>
            </Grid>
          </Grid>
        </SectionCard>
        <Stack direction="row" justifyContent="flex-end">
          <Button type="submit" variant="contained" disabled={submitting || isFetching || isError}>
            {submitting ? 'Provisioning…' : 'Add subdomain'}
          </Button>
        </Stack>
      </Stack>
    </Box>
  )
}
