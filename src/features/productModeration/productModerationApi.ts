import { baseApi } from '../../api/baseApi'
import type { ApiEnvelope, PaginatedMeta } from '../../types/api'
import type {
  ModeratableProduct,
  ProductModerationListResponse,
  ProductModerationParams,
} from './productModerationTypes'

type PaginatedEnvelope<T> = Omit<ApiEnvelope<T>, 'meta'> & { meta: PaginatedMeta }

export const productModerationApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getModerationProducts: builder.query<ProductModerationListResponse, ProductModerationParams>({
      query: (params) => ({ url: '/platform/products', params }),
      transformResponse: (response: PaginatedEnvelope<ModeratableProduct[]>) => ({
        products: response.data,
        pagination: response.meta,
      }),
      providesTags: (result) => [
        { type: 'ProductModeration', id: 'LIST' },
        ...(result?.products.map(({ id }) => ({ type: 'ProductModeration' as const, id })) ?? []),
      ],
      keepUnusedDataFor: 60,
    }),
    removeModeratedProduct: builder.mutation<void, { productId: number; reason: string }>({
      query: ({ productId, reason }) => ({
        url: `/platform/products/${productId}`,
        method: 'DELETE',
        body: { reason },
      }),
      invalidatesTags: (_result, _error, { productId }) => [
        { type: 'ProductModeration', id: productId },
        { type: 'ProductModeration', id: 'LIST' },
      ],
    }),
  }),
})

export const { useGetModerationProductsQuery, useRemoveModeratedProductMutation } = productModerationApi
