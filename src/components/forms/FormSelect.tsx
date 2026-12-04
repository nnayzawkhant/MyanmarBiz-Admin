import { Controller, type Control, type FieldValues, type Path } from 'react-hook-form'
import { FormControl, FormHelperText, InputLabel, MenuItem, Select } from '@mui/material'

export interface SelectOption {
  label: string
  value: string
}

interface FormSelectProps<FormValues extends FieldValues> {
  control: Control<FormValues>
  name: Path<FormValues>
  label: string
  options: readonly SelectOption[]
  required?: boolean
}

export function FormSelect<FormValues extends FieldValues>({ control, name, label, options, required }: FormSelectProps<FormValues>) {
  const id = `select-${String(name)}`
  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => (
        <FormControl fullWidth error={Boolean(fieldState.error)} required={required}>
          <InputLabel id={`${id}-label`}>{label}</InputLabel>
          <Select {...field} labelId={`${id}-label`} id={id} label={label} value={field.value ?? ''}>
            {options.map((option) => <MenuItem key={option.value} value={option.value}>{option.label}</MenuItem>)}
          </Select>
          {fieldState.error?.message && <FormHelperText>{fieldState.error.message}</FormHelperText>}
        </FormControl>
      )}
    />
  )
}
