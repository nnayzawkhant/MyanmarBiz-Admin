import { useEffect, useState } from 'react'
import { Autocomplete, CircularProgress, TextField } from '@mui/material'
import { Controller, type Control, type FieldValues, type Path } from 'react-hook-form'
import { useGetPlatformUsersQuery } from '../shopApi'
import type { PlatformUser } from '../shopTypes'

interface ShopOwnerAutocompleteProps<FormValues extends FieldValues> {
  control: Control<FormValues>
  name: Path<FormValues>
  disabled?: boolean
}

export function ShopOwnerAutocomplete<FormValues extends FieldValues>({
  control,
  name,
  disabled = false,
}: ShopOwnerAutocompleteProps<FormValues>) {
  const [search, setSearch] = useState('')
  const [debouncedSearch, setDebouncedSearch] = useState('')

  useEffect(() => {
    const timer = window.setTimeout(() => setDebouncedSearch(search.trim()), 350)
    return () => window.clearTimeout(timer)
  }, [search])

  const { data, isFetching } = useGetPlatformUsersQuery({
    search: debouncedSearch,
    page: 1,
    per_page: 20,
    status: 'active',
  })
  const options = data?.users.filter((user) => !user.roles.some((role) => role.slug === 'platform-owner')) ?? []

  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => {
        const selected = options.find((user) => user.id === field.value) ?? null
        return (
          <Autocomplete<PlatformUser>
            options={options}
            value={selected}
            loading={isFetching}
            disabled={disabled}
            onChange={(_event, user) => field.onChange(user?.id)}
            onInputChange={(_event, value, reason) => {
              if (reason === 'input') setSearch(value)
              if (reason === 'clear') setSearch('')
            }}
            getOptionLabel={(user) => `${user.name} · ${user.email}`}
            isOptionEqualToValue={(option, value) => option.id === value.id}
            noOptionsText={debouncedSearch ? 'No active eligible users found.' : 'No eligible users found.'}
            renderInput={(params) => (
              <TextField
                {...params}
                label="Shop owner"
                required
                error={Boolean(fieldState.error)}
                helperText={fieldState.error?.message ?? 'Search active platform users. Platform Owner accounts cannot own shops.'}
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
        )
      }}
    />
  )
}
