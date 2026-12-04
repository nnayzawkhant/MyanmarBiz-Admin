import { baseApi } from '../../api/baseApi'
import type { ApiEnvelope } from '../../types/api'
import type {
  CreateShopRequest,
  PlatformUser,
  PlatformUserListResponse,
  PlatformUserQuery,
  Shop,
  ShopListQuery,
  ShopListResponse,
  UpdateShopRequest,
} from './shopTypes'

interface ApiMeta {
  current_page: number
  per_page: number
  total: number
  last_page: number
  from: number | null
  to: number | null
}

type ApiEnvelopeWithMeta<T> = Omit<ApiEnvelope<T>, 'meta'> & { meta: ApiMeta }

export const shopApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getShops: builder.query<ShopListResponse, ShopListQuery>({
      query: (params) => ({ url: '/platform/shops', params }),
      transformResponse: (response: ApiEnvelopeWithMeta<Shop[]>) => ({
        shops: response.data,
        pagination: response.meta,
      }),
      providesTags: (result) => [
        { type: 'ShopList', id: 'LIST' },
        ...(result?.shops.map(({ id }) => ({ type: 'Shop' as const, id })) ?? []),
      ],
      keepUnusedDataFor: 60,
    }),
    getShop: builder.query<Shop, number>({
      query: (id) => `/platform/shops/${id}`,
      transformResponse: (response: ApiEnvelope<{ shop: Shop }>) => response.data.shop,
      providesTags: (_result, _error, id) => [{ type: 'Shop', id }],
    }),
    getPlatformUsers: builder.query<PlatformUserListResponse, PlatformUserQuery>({
      query: (params) => ({ url: '/platform/users', params }),
      transformResponse: (response: ApiEnvelopeWithMeta<PlatformUser[]>) => ({
        users: response.data,
        pagination: response.meta,
      }),
      providesTags: ['Users'],
    }),
    createShop: builder.mutation<Shop, CreateShopRequest>({
      query: (body) => ({ url: '/platform/shops', method: 'POST', body }),
      transformResponse: (response: ApiEnvelope<{ shop: Shop }>) => response.data.shop,
      invalidatesTags: [{ type: 'ShopList', id: 'LIST' }],
    }),
    updateShop: builder.mutation<Shop, { id: number; body: UpdateShopRequest }>({
      query: ({ id, body }) => ({ url: `/platform/shops/${id}`, method: 'PUT', body }),
      transformResponse: (response: ApiEnvelope<{ shop: Shop }>) => response.data.shop,
      invalidatesTags: (_result, _error, { id }) => [
        { type: 'Shop', id },
        { type: 'ShopList', id: 'LIST' },
      ],
    }),
    activateShop: builder.mutation<Shop, number>({
      query: (id) => ({ url: `/platform/shops/${id}/activate`, method: 'POST' }),
      transformResponse: (response: ApiEnvelope<{ shop: Shop }>) => response.data.shop,
      invalidatesTags: (_result, _error, id) => [
        { type: 'Shop', id },
        { type: 'ShopList', id: 'LIST' },
      ],
    }),
    suspendShop: builder.mutation<Shop, number>({
      query: (id) => ({ url: `/platform/shops/${id}/suspend`, method: 'POST' }),
      transformResponse: (response: ApiEnvelope<{ shop: Shop }>) => response.data.shop,
      invalidatesTags: (_result, _error, id) => [
        { type: 'Shop', id },
        { type: 'ShopList', id: 'LIST' },
      ],
    }),
    deleteShop: builder.mutation<void, number>({
      query: (id) => ({ url: `/platform/shops/${id}`, method: 'DELETE' }),
      invalidatesTags: (_result, _error, id) => [
        { type: 'Shop', id },
        { type: 'ShopList', id: 'LIST' },
      ],
    }),
  }),
})

export const {
  useGetShopsQuery,
  useGetShopQuery,
  useGetPlatformUsersQuery,
  useCreateShopMutation,
  useUpdateShopMutation,
  useActivateShopMutation,
  useSuspendShopMutation,
  useDeleteShopMutation,
} = shopApi
