import { baseApi } from '../../api/baseApi'
import type { ApiEnvelope, PaginatedMeta } from '../../types/api'
import type {
  PlatformRole,
  PlatformRoleListResponse,
  PlatformUser,
  UserRoleAssignment,
  UserListParams,
  UserListResponse,
  UserStatusRequest,
} from './userTypes'

type PaginatedEnvelope<T> = Omit<ApiEnvelope<T>, 'meta'> & { meta: PaginatedMeta }

export const userApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getUsers: builder.query<UserListResponse, UserListParams>({
      query: (params) => ({ url: '/platform/users', params }),
      transformResponse: (response: PaginatedEnvelope<PlatformUser[]>) => ({
        users: response.data,
        pagination: response.meta,
      }),
      providesTags: (result) => [
        { type: 'Users', id: 'LIST' },
        ...(result?.users.map(({ id }) => ({ type: 'Users' as const, id })) ?? []),
      ],
      keepUnusedDataFor: 60,
    }),
    getUser: builder.query<PlatformUser, number>({
      query: (id) => `/platform/users/${id}`,
      transformResponse: (response: ApiEnvelope<{ user: PlatformUser }>) => response.data.user,
      providesTags: (_result, _error, id) => [{ type: 'Users', id }],
    }),
    updateUserStatus: builder.mutation<Pick<PlatformUser, 'id' | 'status'>, UserStatusRequest>({
      query: ({ userId, status }) => ({
        url: `/platform/users/${userId}/status`,
        method: 'PUT',
        body: { status },
      }),
      transformResponse: (response: ApiEnvelope<{ user: Pick<PlatformUser, 'id' | 'status'> }>) => response.data.user,
      invalidatesTags: (_result, _error, { userId }) => [
        { type: 'Users', id: userId },
        { type: 'Users', id: 'LIST' },
      ],
    }),
    getPlatformRoles: builder.query<PlatformRoleListResponse, { page: number; per_page: number }>({
      query: (params) => ({ url: '/platform/roles', params }),
      transformResponse: (response: PaginatedEnvelope<PlatformRole[]>) => ({
        roles: response.data,
        pagination: response.meta,
      }),
      providesTags: ['Roles'],
      keepUnusedDataFor: 300,
    }),
    assignUserRole: builder.mutation<UserRoleAssignment, { userId: number; role_id: number; shop_id: number | null }>({
      query: ({ userId, role_id, shop_id }) => ({
        url: `/platform/users/${userId}/roles`,
        method: 'POST',
        body: { role_id, shop_id },
      }),
      transformResponse: (response: ApiEnvelope<{ assignment: UserRoleAssignment }>) => response.data.assignment,
      invalidatesTags: (_result, _error, { userId }) => [
        { type: 'Users', id: userId },
        { type: 'Users', id: 'LIST' },
      ],
    }),
  }),
})

export const {
  useGetUsersQuery,
  useGetUserQuery,
  useUpdateUserStatusMutation,
  useGetPlatformRolesQuery,
  useAssignUserRoleMutation,
} = userApi
