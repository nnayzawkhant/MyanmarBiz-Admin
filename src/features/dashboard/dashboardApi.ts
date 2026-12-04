import { baseApi } from '../../api/baseApi'
import type { ApiEnvelope } from '../../types/api'
import type { DashboardSummary } from './dashboardTypes'

export const dashboardApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getDashboard: builder.query<DashboardSummary, void>({
      query: () => '/platform/dashboard',
      transformResponse: (response: ApiEnvelope<DashboardSummary>) => response.data,
      providesTags: ['PlatformDashboard'],
      keepUnusedDataFor: 60,
    }),
  }),
})

export const { useGetDashboardQuery, useLazyGetDashboardQuery } = dashboardApi
