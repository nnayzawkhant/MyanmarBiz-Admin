import { ConfirmDialog } from '../../../components/feedback/ConfirmDialog'

export function PaymentFailureDialog({
  open,
  loading,
  onClose,
  onConfirm,
}: {
  open: boolean
  loading: boolean
  onClose: () => void
  onConfirm: () => void
}) {
  return (
    <ConfirmDialog
      open={open}
      title="Mark payment as failed?"
      description="This marks the pending subscription payment as failed and the subscription as past due. This action is recorded by the backend and cannot be undone here."
      confirmLabel="Mark as failed"
      loading={loading}
      onClose={onClose}
      onConfirm={onConfirm}
    />
  )
}
