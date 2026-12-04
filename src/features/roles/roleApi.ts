import { baseApi } from '../../api/baseApi'
import type { ApiEnvelope, PaginatedMeta } from '../../types/api'
import type {
  CreateRolePayload,
  Permission,
  Role,
  RoleListParams,
  RoleListResponse,
  RoleMutationResponse,
  UpdateRolePayload,
} from './roleTypes'

type PaginatedEnvelope<T> = Omit<ApiEnvelope<T>, 'meta'> & { meta: PaginatedMeta }

export const roleApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getRoles: builder.query<RoleListResponse, RoleListParams>({
      query: (params) => ({ url: '/platform/roles', params }),
      transformResponse: (response: PaginatedEnvelope<Role[]>) => ({
        roles: response.data,
        pagination: response.meta,
      }),
      providesTags: (result) => [
        'Roles',
        { type: 'Roles', id: 'LIST' },
        ...(result?.roles.map(({ id }) => ({ type: 'Role' as const, id })) ?? []),
      ],
      keepUnusedDataFor: 60,
    }),
    getRole: builder.query<Role, number>({
      async queryFn(id, _api, _extraOptions, baseQuery) {
        let page = 1
        let lastPage = 1
        do {
          const response = await baseQuery({ url: '/platform/roles', params: { page, per_page: 100 } })
          if (response.error) return { error: response.error }
          const payload = response.data as PaginatedEnvelope<Role[]>
          const found = payload.data.find((role) => role.id === id)
          if (found) return { data: found }
          lastPage = payload.meta.last_page
          page += 1
        } while (page <= lastPage)
        return { error: { status: 404, data: { message: 'Role not found.' } } }
      },
      providesTags: (_result, _error, id) => [{ type: 'Role', id }],
    }),
    getAllPermissions: builder.query<Permission[], void>({
      async queryFn(_arg, _api, _extraOptions, baseQuery) {
        const permissions: Permission[] = []
        let page = 1
        let lastPage = 1
        do {
          const response = await baseQuery({ url: '/platform/permissions', params: { page, per_page: 100 } })
          if (response.error) return { error: response.error }
          const payload = response.data as PaginatedEnvelope<Permission[]>
          permissions.push(...payload.data)
          lastPage = payload.meta.last_page
          page += 1
        } while (page <= lastPage)
        return { data: permissions }
      },
      providesTags: ['Permissions'],
      keepUnusedDataFor: 300,
    }),
    createRole: builder.mutation<Role, CreateRolePayload>({
      query: (body) => ({ url: '/platform/roles', method: 'POST', body }),
      transformResponse: (response: ApiEnvelope<RoleMutationResponse>) => response.data.role,
      invalidatesTags: ['Roles', { type: 'Roles', id: 'LIST' }],
    }),
    updateRole: builder.mutation<Role, UpdateRolePayload>({
      query: ({ id, ...body }) => ({ url: `/platform/roles/${id}`, method: 'PUT', body }),
      transformResponse: (response: ApiEnvelope<RoleMutationResponse>) => response.data.role,
      invalidatesTags: (_result, _error, { id }) => [
        'Roles',
        { type: 'Roles', id: 'LIST' },
        { type: 'Role', id },
      ],
    }),
    deleteRole: builder.mutation<void, number>({
      query: (id) => ({ url: `/platform/roles/${id}`, method: 'DELETE' }),
      invalidatesTags: (_result, _error, id) => [
        'Roles',
        { type: 'Roles', id: 'LIST' },
        { type: 'Role', id },
      ],
    }),
    saveRolePermissions: builder.mutation<Role, { id: number; permission_ids: number[] }>({
      query: ({ id, permission_ids }) => ({
        url: `/platform/roles/${id}`,
        method: 'PUT',
        body: { permission_ids },
      }),
      transformResponse: (response: ApiEnvelope<RoleMutationResponse>) => response.data.role,
      invalidatesTags: (_result, _error, { id }) => [
        'Roles',
        { type: 'Roles', id: 'LIST' },
        { type: 'Role', id },
        'Permissions',
      ],
    }),
  }),
})

export const {
  useGetRolesQuery,
  useGetRoleQuery,
  useGetAllPermissionsQuery,
  useCreateRoleMutation,
  useUpdateRoleMutation,
  useDeleteRoleMutation,
  useSaveRolePermissionsMutation,
} = roleApi
