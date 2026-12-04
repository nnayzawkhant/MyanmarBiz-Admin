import { baseApi } from '../../api/baseApi'
import { clearAuthenticatedUser, setAuthenticatedUser } from './authSlice'
import { clearPermissions } from '../permissions/permissionSlice'
import { clearAccessToken, getAccessToken, setAccessToken } from '../../api/tokenVault'
import type { ApiEnvelope } from '../../types/api'
import type { AuthUser, CurrentUserResponse, LoginRequest, LoginResponse } from './authTypes'

function isNullableString(value: unknown): value is string | null {
  return value === null || typeof value === 'string'
}

function isStringArray(value: unknown): value is string[] {
  return Array.isArray(value) && value.every((item) => typeof item === 'string')
}

function isAuthUser(value: unknown): value is AuthUser {
  if (typeof value !== 'object' || value === null) return false

  return 'id' in value && typeof value.id === 'number'
    && 'name' in value && typeof value.name === 'string'
    && 'email' in value && typeof value.email === 'string'
    && 'phone' in value && isNullableString(value.phone)
    && 'status' in value && typeof value.status === 'string'
    && 'email_verified_at' in value && isNullableString(value.email_verified_at)
    && 'phone_verified_at' in value && isNullableString(value.phone_verified_at)
    && 'created_at' in value && isNullableString(value.created_at)
    && (!('roles' in value) || isStringArray(value.roles))
    && (!('permissions' in value) || isStringArray(value.permissions))
}

function isLoginResponse(value: unknown): value is ApiEnvelope<LoginResponse> {
  if (typeof value !== 'object' || value === null || !('data' in value)) return false
  const { data } = value
  if (typeof data !== 'object' || data === null || !('token' in data) || !('user' in data)) return false
  return typeof data.token === 'string' && data.token.length > 0 && isAuthUser(data.user)
}

export const authApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    login: builder.mutation<LoginResponse, LoginRequest>({
      async queryFn(credentials, api, _extraOptions, baseQuery) {
        const result = await baseQuery({ url: '/auth/login', method: 'POST', body: credentials })
        if (result.error) return { error: result.error }

        if (!isLoginResponse(result.data)) {
          return {
            error: {
              status: 'CUSTOM_ERROR',
              error: 'The authentication service returned an invalid response.',
            },
          }
        }

        const { user, token } = result.data.data
        setAccessToken(token)
        api.dispatch(setAuthenticatedUser(user))
        api.dispatch(clearPermissions())
        return { data: { user, token } }
      },
      invalidatesTags: ['Auth', 'PlatformDashboard'],
    }),
    currentUser: builder.query<AuthUser, void>({
      query: () => '/auth/me',
      transformResponse: (response: ApiEnvelope<CurrentUserResponse>) => response.data.user,
      providesTags: ['Auth'],
    }),
    logout: builder.mutation<void, void>({
      async queryFn(_arg, api, _extraOptions, baseQuery) {
        try {
          if (getAccessToken()) {
            await baseQuery({ url: '/auth/logout', method: 'POST' })
          }
        } finally {
          clearAccessToken()
          api.dispatch(clearAuthenticatedUser())
          api.dispatch(clearPermissions())
          api.dispatch(baseApi.util.resetApiState())
        }
        return { data: undefined }
      },
    }),
  }),
})

export const {
  useLoginMutation,
  useCurrentUserQuery,
  useLazyCurrentUserQuery,
  useLogoutMutation,
} = authApi
