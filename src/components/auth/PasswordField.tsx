import { useState } from 'react'
import { IconButton, InputAdornment } from '@mui/material'
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined'
import VisibilityOffOutlinedIcon from '@mui/icons-material/VisibilityOffOutlined'
import { FormTextField } from '../forms/FormTextField'
import type { Control, FieldValues, Path } from 'react-hook-form'

interface PasswordFieldProps<FormValues extends FieldValues> {
  control: Control<FormValues>
  name: Path<FormValues>
  disabled?: boolean
}

export function PasswordField<FormValues extends FieldValues>({
  control,
  name,
  disabled = false,
}: PasswordFieldProps<FormValues>) {
  const [visible, setVisible] = useState(false)

  return (
    <FormTextField
      control={control}
      name={name}
      label="Password"
      type={visible ? 'text' : 'password'}
      required
      autoComplete="current-password"
      disabled={disabled}
      endAdornment={
        <InputAdornment position="end">
          <IconButton
            aria-label={visible ? 'Hide password' : 'Show password'}
            aria-pressed={visible}
            edge="end"
            onClick={() => setVisible((previous) => !previous)}
            disabled={disabled}
          >
            {visible ? <VisibilityOffOutlinedIcon /> : <VisibilityOutlinedIcon />}
          </IconButton>
        </InputAdornment>
      }
    />
  )
}
