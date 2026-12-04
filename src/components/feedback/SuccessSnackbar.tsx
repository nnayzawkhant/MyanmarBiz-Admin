import { useSnackbar } from 'notistack'

export function useSuccessSnackbar() {
  const { enqueueSnackbar } = useSnackbar()
  return (message: string) => enqueueSnackbar(message, { variant: 'success' })
}
