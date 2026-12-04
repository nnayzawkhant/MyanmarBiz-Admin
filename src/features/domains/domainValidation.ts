import { z } from 'zod'

export const domainFormSchema = z.object({
  shop_id: z.number().int().positive('Select a shop.'),
  label: z.string().trim().min(1, 'Subdomain label is required.').max(63)
    .regex(/^[a-z0-9](?:[a-z0-9-]*[a-z0-9])?$/, 'Use lowercase letters, numbers, and internal hyphens only.'),
  is_primary: z.boolean(),
})

export type DomainFormValues = z.infer<typeof domainFormSchema>
