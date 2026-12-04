import { Autocomplete, TextField } from '@mui/material'
import { Controller, type Control, type FieldValues, type Path } from 'react-hook-form'

interface FormAutocompleteProps<FormValues extends FieldValues> {
  control: Control<FormValues>
  name: Path<FormValues>
  label: string
  options: readonly string[]
}

export function FormAutocomplete<FormValues extends FieldValues>({ control, name, label, options }: FormAutocompleteProps<FormValues>) {
  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => (
        <Autocomplete
          options={options}
          value={typeof field.value === 'string' ? field.value : null}
          onChange={(_event, value) => field.onChange(value ?? '')}
          onBlur={field.onBlur}
          renderInput={(params) => <TextField {...params} label={label} error={Boolean(fieldState.error)} helperText={fieldState.error?.message} />}
        />
      )}
    />
  )
}
