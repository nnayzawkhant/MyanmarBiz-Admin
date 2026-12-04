import { baseApi } from '../../api/baseApi'
import type { ApiEnvelope, PaginatedMeta } from '../../types/api'
import type {
  SubscriptionPayment,
  SubscriptionPaymentActionResponse,
  SubscriptionPaymentListParams,
  SubscriptionPaymentListResponse,
  VerifySubscriptionPaymentRequest,
} from './paymentTypes'

type PaginatedEnvelope<T> = Omit<ApiEnvelope<T>, 'meta'> & { meta: PaginatedMeta }

export const paymentApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getSubscriptionPayments: builder.query<SubscriptionPaymentListResponse, SubscriptionPaymentListParams>({
      query: (params) => ({ url: '/platform/subscription-payments', params }),
      transformResponse: (response: PaginatedEnvelope<SubscriptionPayment[]>) => ({
        payments: response.data,
        pagination: response.meta,
      }),
      providesTags: (result) => [
        { type: 'Payments', id: 'LIST' },
        ...(result?.payments.map(({ id }) => ({ type: 'Payments' as const, id })) ?? []),
      ],
      keepUnusedDataFor: 60,
    }),
    getSubscriptionPayment: builder.query<SubscriptionPayment, number>({
      async queryFn(id, _api, _extraOptions, baseQuery) {
        let page = 1
        let lastPage = 1

        do {
          const response = await baseQuery({
            url: '/platform/subscription-payments',
            params: { page, per_page: 100 },
          })
          if (response.error) return { error: response.error }

          const payload = response.data as PaginatedEnvelope<SubscriptionPayment[]>
          const payment = payload.data.find((item) => item.id === id)
          if (payment) return { data: payment }

          lastPage = payload.meta.last_page
          page += 1
        } while (page <= lastPage)

        return { error: { status: 404, data: { message: 'Subscription payment not found.' } } }
      },
      providesTags: (_result, _error, id) => [{ type: 'Payments', id }],
    }),
    verifySubscriptionPayment: builder.mutation<SubscriptionPaymentActionResponse, VerifySubscriptionPaymentRequest>({
      query: ({ id, reference }) => ({
        url: `/platform/subscription-payments/${id}/verify`,
        method: 'POST',
        ...(reference ? { body: { reference } } : {}),
      }),
      transformResponse: (response: ApiEnvelope<{ payment: SubscriptionPaymentActionResponse }>) => response.data.payment,
      invalidatesTags: (_result, _error, { id }) => [
        { type: 'Payments', id },
        { type: 'Payments', id: 'LIST' },
        'Subscriptions',
      ],
    }),
    revertSubscriptionPaymentVerification: builder.mutation<SubscriptionPaymentActionResponse, { id: number; reason: string }>({
      query: ({ id, reason }) => ({
        url: `/platform/subscription-payments/${id}/revert-verification`,
        method: 'POST',
        body: { reason },
      }),
      transformResponse: (response: ApiEnvelope<{ payment: SubscriptionPaymentActionResponse }>) => response.data.payment,
      invalidatesTags: (_result, _error, { id }) => [
        { type: 'Payments', id },
        { type: 'Payments', id: 'LIST' },
        'Subscriptions',
      ],
    }),
    failSubscriptionPayment: builder.mutation<SubscriptionPaymentActionResponse, number>({
      query: (id) => ({
        url: `/platform/subscription-payments/${id}/fail`,
        method: 'POST',
      }),
      transformResponse: (response: ApiEnvelope<{ payment: SubscriptionPaymentActionResponse }>) => response.data.payment,
      invalidatesTags: (_result, _error, id) => [
        { type: 'Payments', id },
        { type: 'Payments', id: 'LIST' },
        'Subscriptions',
      ],
    }),
  }),
})

export const {
  useGetSubscriptionPaymentsQuery,
  useGetSubscriptionPaymentQuery,
  useVerifySubscriptionPaymentMutation,
  useRevertSubscriptionPaymentVerificationMutation,
  useFailSubscriptionPaymentMutation,
} = paymentApi
