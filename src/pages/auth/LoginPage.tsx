import { useState } from 'react'
import { zodResolver } from '@hookform/resolvers/zod'
import {
  Alert,
  Box,
  Button,
  Checkbox,
  FormControlLabel,
  FormHelperText,
  Link,
  Stack,
  Tooltip,
  Typography,
} from '@mui/material'
import LockOutlinedIcon from '@mui/icons-material/LockOutlined'
import { useForm } from 'react-hook-form'
import { Link as RouterLink, useLocation, useNavigate } from 'react-router-dom'
import { useLoginMutation, useLazyCurrentUserQuery, useLogoutMutation } from '../../features/auth/authApi'
import { loginSchema, type LoginValues } from '../../features/auth/authValidation'
import { useLazyGetDashboardQuery } from '../../features/dashboard/dashboardApi'
import { FormTextField } from '../../components/forms/FormTextField'
import { PasswordField } from '../../components/auth/PasswordField'
import { BrandMark } from '../../components/common/BrandMark'
import { useSuccessSnackbar } from '../../components/feedback/SuccessSnackbar'
import { getAuthenticationErrorMessage } from '../../utils/apiErrors'

interface LoginLocationState {
  from?: string
}

function getErrorStatus(error: unknown): number | undefined {
  if (typeof error !== 'object' || error === null || !('status' in error)) return undefined
  return typeof error.status === 'number' ? error.status : undefined
}

export function LoginPage() {
  const [login, { isLoading }] = useLoginMutation()
  const [fetchCurrentUser] = useLazyCurrentUserQuery()
  const [fetchPlatformDashboard] = useLazyGetDashboardQuery()
  const [logout] = useLogoutMutation()
  const [apiError, setApiError] = useState<string | null>(null)
  const [isVerifying, setIsVerifying] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()
  const showSuccess = useSuccessSnackbar()
  const { control, handleSubmit } = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    mode: 'onTouched',
    reValidateMode: 'onChange',
    defaultValues: { login: '', password: '' },
  })

  const onSubmit = async (values: LoginValues) => {
    setApiError(null)
    try {
      await login({ ...values, device_name: 'myanmarbiz-platform-admin' }).unwrap()
      setIsVerifying(true)
      await fetchCurrentUser().unwrap()
      await fetchPlatformDashboard().unwrap()

      showSuccess('Login successful.')
      const state = location.state as LoginLocationState | null
      navigate(state?.from?.startsWith('/') ? state.from : '/dashboard', { replace: true })
    } catch (error) {
      if (getErrorStatus(error) === 403) {
        await logout().unwrap().catch(() => undefined)
        navigate('/errors/403', { replace: true })
        return
      }

      setApiError(getAuthenticationErrorMessage(error))
    } finally {
      setIsVerifying(false)
    }
  }

  const submitting = isLoading || isVerifying

  return (
    <Stack spacing={3.5} sx={{ maxWidth: 430, mx: 'auto', width: '100%' }}>
      <Box sx={{ display: { xs: 'flex', md: 'none' }, alignItems: 'center', gap: 1.25, mb: 1 }}>
        <BrandMark size={36} />
        <Typography variant="h5">MyanmarBiz</Typography>
      </Box>
      <Box>
        <Box sx={{ display: 'grid', placeItems: 'center', width: 48, height: 48, borderRadius: 3, bgcolor: 'primary.light', color: 'primary.main', mb: 2.5 }}>
          <LockOutlinedIcon />
        </Box>
        <Typography variant="h2">Welcome back</Typography>
        <Typography color="text.secondary" mt={1}>Sign in to your Platform Owner account.</Typography>
      </Box>
      {apiError && <Alert severity="error" role="alert">{apiError}</Alert>}
      <Box component="form" onSubmit={handleSubmit(onSubmit)} noValidate>
        <Stack spacing={2.25}>
          <FormTextField
            control={control}
            name="login"
            label="Email"
            required
            autoComplete="username"
            disabled={submitting}
          />
          <PasswordField control={control} name="password" disabled={submitting} />
          <Box>
            <Tooltip title="Persistent sessions are not supported by the current bearer-token setup. This browser session ends when the page is reloaded.">
              <span>
                <FormControlLabel control={<Checkbox disabled />} label="Remember me" />
              </span>
            </Tooltip>
            <FormHelperText sx={{ mt: -0.5 }}>
              Sign-in is kept in memory and ends when the page reloads.
            </FormHelperText>
          </Box>
          <Button type="submit" fullWidth variant="contained" size="large" disabled={submitting} sx={{ mt: 0.5 }}>
            {submitting ? 'Signing in…' : 'Sign in'}
          </Button>
        </Stack>
      </Box>
      <Typography variant="caption" color="text.secondary">
        Access is restricted to authorized platform administrators.{' '}
        <Link component={RouterLink} to="/errors/403" underline="hover">Learn about access</Link>
      </Typography>
    </Stack>
  )
}
