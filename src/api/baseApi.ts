import {
  createApi,
  fetchBaseQuery,
  type BaseQueryFn,
  type FetchArgs,
  type FetchBaseQueryError,
} from '@reduxjs/toolkit/query/react'
import { clearAuthenticatedUser } from '../features/auth/authSlice'
import { clearPermissions } from '../features/permissions/permissionSlice'
import { clearAccessToken, getAccessToken } from './tokenVault'

const apiBaseUrl = import.meta.env.VITE_API_BASE_URL?.trim() ?? ''

const rawBaseQuery = fetchBaseQuery({
  baseUrl: apiBaseUrl,
  credentials: 'omit',
  prepareHeaders(headers) {
    headers.set('Accept', 'application/json')
    const token = getAccessToken()
    if (token) headers.set('Authorization', `Bearer ${token}`)
    return headers
  },
})

export function shouldClearAuthenticationOnUnauthorized(
  args: string | FetchArgs,
  requestToken: string | null,
  currentToken: string | null,
): boolean {
  const requestUrl = typeof args === 'string' ? args : args.url
  const endpoint = (requestUrl.split('?')[0] ?? requestUrl).replace(/^\/+/, '')

  return requestToken !== null
    && requestToken === currentToken
    && endpoint !== 'auth/login'
}

const baseQueryWithAuth: BaseQueryFn<string | FetchArgs, unknown, FetchBaseQueryError> = async (
  args,
  api,
  extraOptions,
) => {
  if (!apiBaseUrl) {
    return {
      error: {
        status: 'CUSTOM_ERROR',
        error: 'VITE_API_BASE_URL is not configured.',
      },
    }
  }

  const requestToken = getAccessToken()
  const result = await rawBaseQuery(args, api, extraOptions)

  if (
    result.error?.status === 401
    && shouldClearAuthenticationOnUnauthorized(args, requestToken, getAccessToken())
  ) {
    clearAccessToken()
    api.dispatch(clearAuthenticatedUser())
    api.dispatch(clearPermissions())
    api.dispatch(baseApi.util.resetApiState())
  }
  return result
}

export const baseApi = createApi({
  reducerPath: 'api',
  baseQuery: baseQueryWithAuth,
  tagTypes: ['Auth', 'PlatformDashboard', 'Shop', 'ShopList', 'Shops', 'Users', 'Roles', 'Role', 'RoleUsers', 'Permissions', 'Subscriptions', 'Domains', 'Payments', 'Reports', 'AuditLogs', 'Settings', 'ProductModeration'],
  endpoints: () => ({}),
})
