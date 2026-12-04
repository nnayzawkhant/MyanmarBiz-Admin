import { baseApi } from '../../api/baseApi'
import type { ApiEnvelope, PaginatedMeta } from '../../types/api'
import type {
  ShopSubscription,
  SubscriptionListResponse,
  SubscriptionPlan,
  SubscriptionPlanPayload,
} from './subscriptionTypes'

type PaginatedEnvelope<T> = Omit<ApiEnvelope<T>, 'meta'> & { meta: PaginatedMeta }

export const subscriptionApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getSubscriptionPlans: builder.query<SubscriptionPlan[], void>({
      query: () => '/platform/plans',
      transformResponse: (response: ApiEnvelope<{ plans: SubscriptionPlan[] }>) => response.data.plans,
      providesTags: (result) => [
        { type: 'Subscriptions', id: 'PLANS' },
        ...(result?.map(({ id }) => ({ type: 'Subscriptions' as const, id: `PLAN-${id}` })) ?? []),
      ],
    }),
    createSubscriptionPlan: builder.mutation<SubscriptionPlan, SubscriptionPlanPayload>({
      query: (body) => ({ url: '/platform/plans', method: 'POST', body }),
      transformResponse: (response: ApiEnvelope<{ plan: SubscriptionPlan }>) => response.data.plan,
      invalidatesTags: [{ type: 'Subscriptions', id: 'PLANS' }],
    }),
    updateSubscriptionPlan: builder.mutation<SubscriptionPlan, { id: number; body: SubscriptionPlanPayload }>({
      query: ({ id, body }) => ({ url: `/platform/plans/${id}`, method: 'PUT', body }),
      transformResponse: (response: ApiEnvelope<{ plan: SubscriptionPlan }>) => response.data.plan,
      invalidatesTags: (_result, _error, { id }) => [
        { type: 'Subscriptions', id: 'PLANS' },
        { type: 'Subscriptions', id: `PLAN-${id}` },
      ],
    }),
    deleteSubscriptionPlan: builder.mutation<void, number>({
      query: (id) => ({ url: `/platform/plans/${id}`, method: 'DELETE' }),
      invalidatesTags: [{ type: 'Subscriptions', id: 'PLANS' }],
    }),
    getPlatformSubscriptions: builder.query<SubscriptionListResponse, { page: number; per_page: number }>({
      query: (params) => ({ url: '/platform/subscriptions', params }),
      transformResponse: (response: PaginatedEnvelope<ShopSubscription[]>) => ({
        subscriptions: response.data,
        pagination: response.meta,
      }),
      providesTags: ['Subscriptions'],
    }),
    setSubscriptionSuspended: builder.mutation<ShopSubscription, { id: number; suspended: boolean }>({
      query: ({ id, suspended }) => ({
        url: `/platform/subscriptions/${id}/${suspended ? 'suspend' : 'activate'}`,
        method: 'POST',
      }),
      transformResponse: (response: ApiEnvelope<{ subscription: ShopSubscription }>) => response.data.subscription,
      invalidatesTags: ['Subscriptions'],
    }),
  }),
})

export const {
  useGetSubscriptionPlansQuery,
  useCreateSubscriptionPlanMutation,
  useUpdateSubscriptionPlanMutation,
  useDeleteSubscriptionPlanMutation,
  useGetPlatformSubscriptionsQuery,
  useSetSubscriptionSuspendedMutation,
} = subscriptionApi
