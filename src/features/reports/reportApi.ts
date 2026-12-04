import { baseApi } from '../../api/baseApi'
import type { ApiEnvelope } from '../../types/api'
import type { PlatformReportOverview, ReportDateRange } from './reportTypes'

export const reportApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getPlatformReportOverview: builder.query<PlatformReportOverview, ReportDateRange>({
      query: (params) => ({ url: '/platform/reports/overview', params }),
      transformResponse: (response: ApiEnvelope<PlatformReportOverview>) => response.data,
      providesTags: ['Reports'],
      keepUnusedDataFor: 60,
    }),
  }),
})

export const { useGetPlatformReportOverviewQuery } = reportApi
