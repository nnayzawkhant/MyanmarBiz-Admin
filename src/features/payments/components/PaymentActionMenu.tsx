import { useState } from 'react'
import { IconButton, ListItemIcon, ListItemText, Menu, MenuItem, Tooltip } from '@mui/material'
import MoreVertOutlinedIcon from '@mui/icons-material/MoreVertOutlined'
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined'
import CheckCircleOutlineOutlinedIcon from '@mui/icons-material/CheckCircleOutlineOutlined'
import ErrorOutlineOutlinedIcon from '@mui/icons-material/ErrorOutlineOutlined'
import UndoOutlinedIcon from '@mui/icons-material/UndoOutlined'
import { useNavigate } from 'react-router-dom'
import { useSnackbar } from 'notistack'
import { useAppSelector } from '../../../app/hooks'
import {
  useFailSubscriptionPaymentMutation,
  useRevertSubscriptionPaymentVerificationMutation,
  useVerifySubscriptionPaymentMutation,
} from '../paymentApi'
import { canManagePlatformPayments, canReviewPayment } from '../paymentSelectors'
import { getPaymentErrorMessage, getPaymentErrorStatus } from '../paymentErrors'
import type { SubscriptionPayment } from '../paymentTypes'
import { PaymentApprovalDialog } from './PaymentApprovalDialog'
import { PaymentFailureDialog } from './PaymentFailureDialog'
import { PaymentVerificationReversalDialog } from './PaymentVerificationReversalDialog'

export function PaymentActionMenu({ payment, showView = true }: { payment: SubscriptionPayment; showView?: boolean }) {
  const navigate = useNavigate()
  const { enqueueSnackbar } = useSnackbar()
  const state = useAppSelector((current) => current)
  const canManage = canManagePlatformPayments(state)
  const [anchor, setAnchor] = useState<HTMLElement | null>(null)
  const [dialog, setDialog] = useState<'verify' | 'fail' | 'revert' | null>(null)
  const [verifyPayment, verifyMutation] = useVerifySubscriptionPaymentMutation()
  const [revertVerification, revertMutation] = useRevertSubscriptionPaymentVerificationMutation()
  const [failPayment, failMutation] = useFailSubscriptionPaymentMutation()
  const handleError = (error: unknown) => {
    const status = getPaymentErrorStatus(error)
    if (status === 403) navigate('/errors/403', { replace: true })
    else if (status === 401) navigate('/login', { replace: true })
    else enqueueSnackbar(getPaymentErrorMessage(error, 'Unable to update this payment.'), { variant: 'error' })
  }

  const verify = async (reference?: string) => {
    try {
      await verifyPayment({ id: payment.id, ...(reference ? { reference } : {}) }).unwrap()
      enqueueSnackbar('Subscription payment verified successfully.', { variant: 'success' })
      setDialog(null)
    } catch (error) {
      handleError(error)
    }
  }

  const fail = async () => {
    try {
      await failPayment(payment.id).unwrap()
      enqueueSnackbar('Subscription payment marked as failed.', { variant: 'success' })
      setDialog(null)
    } catch (error) {
      handleError(error)
    }
  }

  const revert = async (reason: string) => {
    try {
      await revertVerification({ id: payment.id, reason }).unwrap()
      enqueueSnackbar('Payment confirmation undone. The shop can submit a new plan request.', { variant: 'success' })
      setDialog(null)
    } catch (error) {
      handleError(error)
    }
  }

  return (
    <>
      <Tooltip title={`Actions for payment ${payment.id}`}>
        <IconButton
          aria-label={`Actions for payment ${payment.id}`}
          size="small"
          onClick={(event) => setAnchor(event.currentTarget)}
        >
          <MoreVertOutlinedIcon fontSize="small" />
        </IconButton>
      </Tooltip>
      <Menu anchorEl={anchor} open={Boolean(anchor)} onClose={() => setAnchor(null)}>
        {showView && (
          <MenuItem onClick={() => { setAnchor(null); navigate(`/payments/${payment.id}`) }}>
            <ListItemIcon><VisibilityOutlinedIcon fontSize="small" /></ListItemIcon>
            <ListItemText>View details</ListItemText>
          </MenuItem>
        )}
        {canManage && canReviewPayment(payment) && (
          <>
            <MenuItem onClick={() => { setAnchor(null); setDialog('verify') }}>
              <ListItemIcon><CheckCircleOutlineOutlinedIcon fontSize="small" /></ListItemIcon>
              <ListItemText>Verify and approve</ListItemText>
            </MenuItem>
            <MenuItem onClick={() => { setAnchor(null); setDialog('fail') }}>
              <ListItemIcon><ErrorOutlineOutlinedIcon fontSize="small" /></ListItemIcon>
              <ListItemText>Mark as failed</ListItemText>
            </MenuItem>
          </>
        )}
        {canManage && payment.status === 'paid' && (
          <MenuItem onClick={() => { setAnchor(null); setDialog('revert') }}>
            <ListItemIcon><UndoOutlinedIcon fontSize="small" /></ListItemIcon>
            <ListItemText>Undo confirmation</ListItemText>
          </MenuItem>
        )}
      </Menu>
      <PaymentApprovalDialog
        open={dialog === 'verify'}
        payment={payment}
        loading={verifyMutation.isLoading}
        onClose={() => setDialog(null)}
        onConfirm={(reference) => void verify(reference)}
      />
      <PaymentFailureDialog
        open={dialog === 'fail'}
        loading={failMutation.isLoading}
        onClose={() => setDialog(null)}
        onConfirm={() => void fail()}
      />
      <PaymentVerificationReversalDialog
        open={dialog === 'revert'}
        loading={revertMutation.isLoading}
        onClose={() => setDialog(null)}
        paymentId={payment.id}
        onConfirm={(reason) => void revert(reason)}
      />
    </>
  )
}
