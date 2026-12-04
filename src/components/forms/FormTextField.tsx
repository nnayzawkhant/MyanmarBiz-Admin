import { Controller, type Control, type FieldValues, type Path } from 'react-hook-form'
import { TextField, type TextFieldProps } from '@mui/material'
import type { ReactNode } from 'react'

interface FormTextFieldProps<FormValues extends FieldValues> {
  control: Control<FormValues>
  name: Path<FormValues>
  label: string
  type?: string
  required?: boolean
  multiline?: boolean
  rows?: number
  autoComplete?: string
  disabled?: boolean
  endAdornment?: ReactNode
}

export function FormTextField<FormValues extends FieldValues>({
  control,
  name,
  label,
  type = 'text',
  required = false,
  multiline = false,
  rows,
  autoComplete,
  disabled,
  endAdornment,
}: FormTextFieldProps<FormValues>) {
  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => (
        <TextField
          {...field}
          value={field.value ?? ''}
          label={label}
          type={type}
          required={required}
          multiline={multiline}
          rows={rows}
          autoComplete={autoComplete}
          disabled={disabled}
          slotProps={{ input: { endAdornment } }}
          error={Boolean(fieldState.error)}
          helperText={fieldState.error?.message}
          fullWidth
        />
      )}
    />
  )
}

export type FormTextFieldOptions = Pick<TextFieldProps, 'size' | 'placeholder'>
