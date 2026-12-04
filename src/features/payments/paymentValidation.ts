import { z } from 'zod'

export const paymentVerificationSchema = z.object({
  reference: z.string().trim().min(1, 'Enter the transaction reference.').max(150, 'Reference must be 150 characters or fewer.'),
})

export type PaymentVerificationValues = z.infer<typeof paymentVerificationSchema>
