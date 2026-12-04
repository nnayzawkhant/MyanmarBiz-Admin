import { z } from 'zod'

export const loginSchema = z.object({
  login: z.string().trim().min(1, 'Enter your email address.').email('Enter a valid email address.').max(254),
  password: z.string().min(1, 'Enter your password.').max(200, 'Password must be 200 characters or fewer.'),
})

export type LoginValues = z.infer<typeof loginSchema>
