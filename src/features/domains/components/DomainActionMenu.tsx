import { useState } from 'react'
import { IconButton, ListItemIcon, ListItemText, Menu, MenuItem, Tooltip } from '@mui/material'
import MoreVertOutlinedIcon from '@mui/icons-material/MoreVertOutlined'
import CheckCircleOutlineOutlinedIcon from '@mui/icons-material/CheckCircleOutlineOutlined'
import BlockOutlinedIcon from '@mui/icons-material/BlockOutlined'
import CancelOutlinedIcon from '@mui/icons-material/CancelOutlined'
import { useNavigate } from 'react-router-dom'
import { useSnackbar } from 'notistack'
import { ConfirmDialog } from '../../../components/feedback/ConfirmDialog'
import { useAppSelector } from '../../../app/hooks'
import { canManageDomain, canApproveDomain, canRejectDomain, canActivateDomain, canSuspendDomain } from '../domainSelectors'
import { useUpdateDomainMutation } from '../domainApi'
import { getDomainApiError } from '../domainErrors'
import type { DomainAction, ShopDomain } from '../domainTypes'

const actionLabels: Record<DomainAction, { title: string; description: string; confirm: string; success: string }> = {
  approve: { title: 'Approve domain?', description: 'Only verified domains can be approved. The backend activates the domain and may make it primary if the shop has no primary domain.', confirm: 'Approve domain', success: 'Domain approved and activated.' },
  reject: { title: 'Reject domain?', description: 'This will reject the domain and clear its primary designation if present.', confirm: 'Reject domain', success: 'Domain rejected.' },
  activate: { title: 'Activate domain?', description: 'The backend will activate this suspended domain and assign it primary status only when the shop has no primary domain.', confirm: 'Activate domain', success: 'Domain activated.' },
  suspend: { title: 'Suspend domain?', description: 'This will suspend the active domain and remove its primary designation.', confirm: 'Suspend domain', success: 'Domain suspended.' },
}

function availableActions(domain: ShopDomain): DomainAction[] {
  const actions: DomainAction[] = []
  if (canApproveDomain(domain)) actions.push('approve')
  if (canRejectDomain(domain)) actions.push('reject')
  if (canActivateDomain(domain)) actions.push('activate')
  if (canSuspendDomain(domain)) actions.push('suspend')
  return actions
}

export function DomainActionMenu({ domain }: { domain: ShopDomain }) {
  const navigate = useNavigate()
  const { enqueueSnackbar } = useSnackbar()
  const state = useAppSelector((current) => current)
  const allowed = canManageDomain(state)
  const [anchor, setAnchor] = useState<HTMLElement | null>(null)
  const [action, setAction] = useState<DomainAction | null>(null)
  const [updateDomain, mutation] = useUpdateDomainMutation()

  const confirm = async () => {
    if (!action) return
    try {
      const result = await updateDomain({ id: domain.id, action }).unwrap()
      enqueueSnackbar(actionLabels[action].success, { variant: 'success' })
      setAction(null)
      if (result.id !== domain.id) navigate('/domains')
    } catch (error) {
      const apiError = getDomainApiError(error, 'Unable to update this domain.')
      if (apiError.status === 403) navigate('/errors/403', { replace: true })
      else if (apiError.status === 401) navigate('/login', { replace: true })
      else enqueueSnackbar(apiError.message, { variant: 'error' })
    }
  }

  return (
    <>
      <Tooltip title={`Actions for ${domain.domain}`}>
        <IconButton aria-label={`Actions for ${domain.domain}`} size="small" onClick={(event) => setAnchor(event.currentTarget)}>
          <MoreVertOutlinedIcon fontSize="small" />
        </IconButton>
      </Tooltip>
      <Menu anchorEl={anchor} open={Boolean(anchor)} onClose={() => setAnchor(null)}>
        {allowed && availableActions(domain).map((item) => {
          const Icon = item === 'approve' || item === 'activate' ? CheckCircleOutlineOutlinedIcon
            : item === 'reject' ? CancelOutlinedIcon : BlockOutlinedIcon
          return (
            <MenuItem key={item} onClick={() => { setAnchor(null); setAction(item) }}>
              <ListItemIcon><Icon fontSize="small" /></ListItemIcon><ListItemText>{actionLabels[item].confirm}</ListItemText>
            </MenuItem>
          )
        })}
      </Menu>
      {action && (
        <ConfirmDialog
          open
          title={actionLabels[action].title}
          description={actionLabels[action].description}
          confirmLabel={actionLabels[action].confirm}
          loading={mutation.isLoading}
          onClose={() => setAction(null)}
          onConfirm={() => void confirm()}
        />
      )}
    </>
  )
}
