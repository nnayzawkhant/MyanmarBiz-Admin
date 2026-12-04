import { useState } from 'react'
import { Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle, Button, TextField, Stack } from '@mui/material'

export function PaymentVerificationReversalDialog({
  open,
  loading,
  onClose,
  onConfirm,
  paymentId,
}: {
  open: boolean
  loading: boolean
  onClose: () => void
  onConfirm: (reason: string) => void
  paymentId: number
}) {
  const [reason, setReason] = useState('')

  const close = () => {
    setReason('')
    onClose()
  }
  const confirm = () => {
    const trimmedReason = reason.trim()
    if (!trimmedReason) return
    onConfirm(trimmedReason)
  }

  return (
    <Dialog open={open} onClose={loading ? undefined : close} fullWidth maxWidth="sm" aria-labelledby={`revert-payment-title-${paymentId}`}>
      <DialogTitle id={`revert-payment-title-${paymentId}`}>Cancel confirmed payment?</DialogTitle>
      <DialogContent>
        <Stack spacing={2} sx={{ pt: 1 }}>
          <DialogContentText>
            This cancels the payment and subscription, immediately disables paid-plan features, and lets the shop submit a new plan request.
          </DialogContentText>
          <TextField
            autoFocus
            required
            multiline
            minRows={3}
            maxRows={6}
            label="Reason for cancellation"
            value={reason}
            onChange={(event) => setReason(event.target.value)}
            inputProps={{ maxLength: 500 }}
            helperText={`${reason.length}/500`}
            disabled={loading}
          />
        </Stack>
      </DialogContent>
      <DialogActions sx={{ p: 2.5, pt: 1 }}>
        <Button onClick={close} disabled={loading} color="inherit">Cancel</Button>
        <Button onClick={confirm} disabled={loading || !reason.trim()} variant="contained" color="error">Cancel subscription</Button>
      </DialogActions>
    </Dialog>
  )
}
