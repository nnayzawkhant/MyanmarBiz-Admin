import { FormControlLabel, FormGroup, FormHelperText, Switch } from '@mui/material'
import { Controller, type Control, type FieldValues, type Path } from 'react-hook-form'

interface FormSwitchProps<FormValues extends FieldValues> {
  control: Control<FormValues>
  name: Path<FormValues>
  label: string
}

export function FormSwitch<FormValues extends FieldValues>({ control, name, label }: FormSwitchProps<FormValues>) {
  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => (
        <FormGroup>
          <FormControlLabel control={<Switch checked={Boolean(field.value)} onChange={field.onChange} onBlur={field.onBlur} slotProps={{ input: { ref: field.ref } }} />} label={label} />
          {fieldState.error?.message && <FormHelperText error>{fieldState.error.message}</FormHelperText>}
        </FormGroup>
      )}
    />
  )
}
