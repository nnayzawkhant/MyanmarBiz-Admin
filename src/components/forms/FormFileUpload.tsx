import { Button, FormHelperText, Stack, Typography } from '@mui/material'
import UploadFileOutlinedIcon from '@mui/icons-material/UploadFileOutlined'
import { useRef } from 'react'
import { Controller, type Control, type FieldValues, type Path } from 'react-hook-form'

function getFileName(value: unknown): string | undefined {
  if (typeof value !== 'object' || value === null || !('name' in value) || typeof value.name !== 'string') return undefined
  return value.name
}

interface FormFileUploadProps<FormValues extends FieldValues> {
  control: Control<FormValues>
  name: Path<FormValues>
  label: string
  accept?: string
}

export function FormFileUpload<FormValues extends FieldValues>({ control, name, label, accept }: FormFileUploadProps<FormValues>) {
  const inputRef = useRef<HTMLInputElement>(null)
  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => (
        <Stack spacing={1}>
          <input
            ref={inputRef}
            type="file"
            accept={accept}
            hidden
            onChange={(event) => field.onChange(event.target.files?.[0] ?? null)}
            aria-label={label}
          />
          <Stack direction="row" alignItems="center" spacing={1.5}>
            <Button variant="outlined" color="inherit" startIcon={<UploadFileOutlinedIcon />} onClick={() => inputRef.current?.click()}>{label}</Button>
            <Typography variant="body2" color="text.secondary">{getFileName(field.value) ?? 'No file selected'}</Typography>
          </Stack>
          {fieldState.error?.message && <FormHelperText error>{fieldState.error.message}</FormHelperText>}
        </Stack>
      )}
    />
  )
}
