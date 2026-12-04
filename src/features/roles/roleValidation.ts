import { z } from 'zod'

const baseRoleSchema = z.object({
  name: z.string().trim().min(1, 'Role name is required.').max(120, 'Role name must be 120 characters or fewer.'),
  slug: z.string().trim().min(1, 'Role code is required.').max(120)
    .regex(/^[A-Za-z0-9_-]+$/, 'Use letters, numbers, dashes, or underscores only.'),
  description: z.string().max(1000, 'Description must be 1000 characters or fewer.'),
  permission_ids: z.array(z.number().int().positive()),
})

export const roleFormSchema = baseRoleSchema.refine((values) => !['platform-owner', 'shop-owner', 'customer'].includes(values.slug), {
  path: ['slug'],
  message: 'This role code is reserved by the platform.',
})

export const roleEditSchema = baseRoleSchema.omit({ slug: true })

export type RoleFormValues = z.infer<typeof roleFormSchema>
export type RoleEditValues = z.infer<typeof roleEditSchema>
