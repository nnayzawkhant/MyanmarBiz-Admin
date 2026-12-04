import { baseApi } from '../../api/baseApi'
import type { ApiEnvelope, PaginatedMeta } from '../../types/api'
import type { DomainAction, DomainCreatePayload, DomainListParams, DomainListResponse, ShopDomain } from './domainTypes'

type PaginatedEnvelope<T> = Omit<ApiEnvelope<T>, 'meta'> & { meta: PaginatedMeta }

export const domainApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getDomains: builder.query<DomainListResponse, DomainListParams>({
      query: (params) => ({ url: '/platform/domains', params }),
      transformResponse: (response: PaginatedEnvelope<ShopDomain[]>) => ({
        domains: response.data,
        pagination: response.meta,
      }),
      providesTags: (result) => [
        { type: 'Domains', id: 'LIST' },
        ...(result?.domains.map(({ id }) => ({ type: 'Domains' as const, id })) ?? []),
      ],
      keepUnusedDataFor: 60,
    }),
    getDomain: builder.query<ShopDomain, number>({
      async queryFn(id, _api, _extraOptions, baseQuery) {
        let page = 1
        let lastPage = 1
        do {
          const response = await baseQuery({
            url: '/platform/domains',
            params: { page, per_page: 100, sort: '-created_at' },
          })
          if (response.error) return { error: response.error }
          const payload = response.data as PaginatedEnvelope<ShopDomain[]>
          const domain = payload.data.find((item) => item.id === id)
          if (domain) return { data: domain }
          lastPage = payload.meta.last_page
          page += 1
        } while (page <= lastPage)
        return { error: { status: 404, data: { message: 'Domain not found.' } } }
      },
      providesTags: (_result, _error, id) => [{ type: 'Domains', id }],
    }),
    provisionSubdomain: builder.mutation<ShopDomain, DomainCreatePayload>({
      query: ({ shopId, ...body }) => ({
        url: `/platform/shops/${shopId}/domains/subdomain`,
        method: 'POST',
        body,
      }),
      transformResponse: (response: ApiEnvelope<{ domain: ShopDomain }>) => response.data.domain,
      invalidatesTags: ['Domains', { type: 'Domains', id: 'LIST' }, 'Shop', 'ShopList'],
    }),
    updateDomain: builder.mutation<ShopDomain, { id: number; action: DomainAction; is_primary?: boolean }>({
      query: ({ id, action, is_primary }) => ({
        url: `/platform/domains/${id}/${action}`,
        method: 'POST',
        ...(action === 'approve' ? { body: { is_primary: is_primary ?? false } } : {}),
      }),
      transformResponse: (response: ApiEnvelope<{ domain: ShopDomain }>) => response.data.domain,
      invalidatesTags: (_result, _error, { id }) => [
        { type: 'Domains', id },
        { type: 'Domains', id: 'LIST' },
        'Shop',
        'ShopList',
      ],
    }),
  }),
})

export const {
  useGetDomainsQuery,
  useGetDomainQuery,
  useProvisionSubdomainMutation,
  useUpdateDomainMutation,
} = domainApi
