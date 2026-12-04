import { DatePicker } from '@mui/x-date-pickers/DatePicker'
import { Controller, type Control, type FieldValues, type Path } from 'react-hook-form'

function isDateValue(value: unknown): value is Date {
  return typeof value === 'object' && value !== null && Object.prototype.toString.call(value) === '[object Date]'
}

interface FormDatePickerProps<FormValues extends FieldValues> {
  control: Control<FormValues>
  name: Path<FormValues>
  label: string
}

export function FormDatePicker<FormValues extends FieldValues>({ control, name, label }: FormDatePickerProps<FormValues>) {
  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => (
        <DatePicker
          label={label}
          value={isDateValue(field.value) ? field.value : null}
          onChange={field.onChange}
          slotProps={{ textField: { fullWidth: true, onBlur: field.onBlur, error: Boolean(fieldState.error), helperText: fieldState.error?.message } }}
        />
      )}
    />
  )
}
