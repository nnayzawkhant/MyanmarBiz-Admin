import { describe, expect, it } from 'vitest'
import { paymentVerificationSchema } from './paymentValidation'
import { formatPaymentAmount } from './paymentFormatters'

describe('payment verification input', () => {
  it('requires a transaction reference and trims its value', () => {
    expect(paymentVerificationSchema.safeParse({ reference: '' }).success).toBe(false)
    expect(paymentVerificationSchema.parse({ reference: '  TX-42  ' })).toEqual({ reference: 'TX-42' })
  })

  it('rejects references longer than the backend limit', () => {
    expect(paymentVerificationSchema.safeParse({ reference: 'a'.repeat(151) }).success).toBe(false)
  })
})

describe('payment amount presentation', () => {
  it('preserves decimal precision and the API currency', () => {
    expect(formatPaymentAmount('25000.50', 'MMK')).toBe('25,000.50 MMK')
    expect(formatPaymentAmount('25.00', 'USD')).toBe('25.00 USD')
  })
})
