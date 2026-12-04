import { z } from 'zod'

export const assignRoleSchema = z.object({
  role_id: z.number().int().positive('Select a role.'),
  shop_id: z.number().int().positive().nullable(),
})

export type AssignRoleValues = z.infer<typeof assignRoleSchema>

export function roleRequiresShop(roleSlug: string): boolean {
  return roleSlug !== 'platform-owner' && roleSlug !== 'customer'
}
