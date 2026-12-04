import { baseApi } from '../../api/baseApi'
import type { ApiEnvelope, PaginatedMeta } from '../../types/api'
import type { AuditLog, AuditLogListParams, AuditLogListResponse } from './auditLogTypes'

type PaginatedEnvelope<T> = Omit<ApiEnvelope<T>, 'meta'> & { meta: PaginatedMeta }

export const auditLogApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getAuditLogs: builder.query<AuditLogListResponse, AuditLogListParams>({
      query: (params) => ({ url: '/platform/audit-logs', params }),
      transformResponse: (response: PaginatedEnvelope<AuditLog[]>) => ({
        logs: response.data,
        pagination: response.meta,
      }),
      providesTags: (result) => [
        { type: 'AuditLogs', id: 'LIST' },
        ...(result?.logs.map(({ id }) => ({ type: 'AuditLogs' as const, id })) ?? []),
      ],
      keepUnusedDataFor: 60,
    }),
  }),
})

export const { useGetAuditLogsQuery } = auditLogApi
