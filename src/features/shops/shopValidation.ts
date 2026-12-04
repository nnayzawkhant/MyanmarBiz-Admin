import { z } from 'zod'

export const shopFormSchema = z.object({
  name: z.string().trim().min(1, 'Enter a shop name.').max(180),
  owner_id: z.number().int().positive().optional(),
  description: z.string().max(10000).optional(),
  phone: z.string().max(32).optional(),
  email: z.union([z.literal(''), z.email('Enter a valid email address.')]).optional(),
  address: z.string().max(5000).optional(),
  city: z.string().max(100).optional(),
  township: z.string().max(100).optional(),
  state: z.string().max(100).optional(),
  country: z.string().trim().min(1, 'Enter a country.').max(100),
  timezone: z.string().trim().min(1, 'Enter a timezone.'),
  currency: z.string().trim().length(3, 'Enter a 3-letter currency code.').regex(/^[A-Za-z]{3}$/, 'Use a 3-letter currency code.'),
})

export type ShopFormValues = z.infer<typeof shopFormSchema>
