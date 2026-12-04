import { useEffect } from 'react'
import { zodResolver } from '@hookform/resolvers/zod'
import { Button, Dialog, DialogActions, DialogContent, DialogTitle, Stack, TextField, Typography } from '@mui/material'
import { useForm } from 'react-hook-form'
import { paymentVerificationSchema, type PaymentVerificationValues } from '../paymentValidation'
import type { SubscriptionPayment } from '../paymentTypes'
import { formatPaymentAmount } from '../paymentFormatters'
import { PaymentMethodChip } from './PaymentMethodChip'

interface PaymentApprovalDialogProps {
  open: boolean
  payment: SubscriptionPayment
  loading: boolean
  onClose: () => void
  onConfirm: (reference?: string) => void
}

export function PaymentApprovalDialog({ open, payment, loading, onClose, onConfirm }: PaymentApprovalDialogProps) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<PaymentVerificationValues>({
    resolver: zodResolver(paymentVerificationSchema),
    defaultValues: { reference: payment.reference ?? '' },
  })

  useEffect(() => {
    if (open) reset({ reference: payment.reference ?? '' })
  }, [open, payment.id, payment.reference, reset])

  const submit = handleSubmit(({ reference }) => onConfirm(reference || undefined))

  return (
    <Dialog open={open} onClose={loading ? undefined : onClose} fullWidth maxWidth="sm">
      <DialogTitle>Verify and approve payment</DialogTitle>
      <DialogContent>
        <Stack spacing={2} sx={{ pt: 1 }}>
          <Typography color="text.secondary">
            Verify that the subscription payment was received. The backend will mark it paid and update the subscription.
          </Typography>
          <Typography variant="body2"><strong>Shop:</strong> {payment.shop_name}</Typography>
          <Typography variant="body2"><strong>Payment:</strong> #{payment.id}</Typography>
          <Typography variant="body2"><strong>Amount:</strong> {formatPaymentAmount(payment.amount, payment.currency)}</Typography>
          <Typography variant="body2" component="div"><strong>Payment method:</strong> <PaymentMethodChip method={payment.method} /></Typography>
          <TextField
            {...register('reference')}
            label="Transaction reference"
            fullWidth
            inputProps={{ maxLength: 150 }}
            error={Boolean(errors.reference)}
            helperText={errors.reference?.message ?? 'Confirm this transaction reference against the received payment.'}
            disabled={loading}
          />
        </Stack>
      </DialogContent>
      <DialogActions sx={{ p: 2.5, pt: 1 }}>
        <Button onClick={onClose} disabled={loading} color="inherit">Cancel</Button>
        <Button onClick={() => void submit()} disabled={loading} variant="contained">Verify payment</Button>
      </DialogActions>
    </Dialog>
  )
}
