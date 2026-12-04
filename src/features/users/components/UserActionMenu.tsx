import { useState } from 'react'
import { IconButton, ListItemIcon, ListItemText, Menu, MenuItem, Tooltip } from '@mui/material'
import MoreVertOutlinedIcon from '@mui/icons-material/MoreVertOutlined'
import CheckCircleOutlineOutlinedIcon from '@mui/icons-material/CheckCircleOutlineOutlined'
import BlockOutlinedIcon from '@mui/icons-material/BlockOutlined'
import { useNavigate } from 'react-router-dom'
import { useSnackbar } from 'notistack'
import { ConfirmDialog } from '../../../components/feedback/ConfirmDialog'
import { useAppSelector } from '../../../app/hooks'
import { useUpdateUserStatusMutation } from '../userApi'
import { getUserApiError } from '../userErrors'
import { canManageUser } from '../userSelectors'
import type { PlatformUser, UserStatus } from '../userTypes'

interface UserActionMenuProps {
  user: PlatformUser
}

const choices: Array<{ status: UserStatus; label: string; icon: typeof CheckCircleOutlineOutlinedIcon }> = [
  { status: 'active', label: 'Activate', icon: CheckCircleOutlineOutlinedIcon },
  { status: 'pending', label: 'Set pending', icon: BlockOutlinedIcon },
  { status: 'suspended', label: 'Suspend', icon: BlockOutlinedIcon },
  { status: 'disabled', label: 'Disable', icon: BlockOutlinedIcon },
]

export function UserActionMenu({ user }: UserActionMenuProps) {
  const navigate = useNavigate()
  const { enqueueSnackbar } = useSnackbar()
  const permissions = useAppSelector((state) => state)
  const [anchor, setAnchor] = useState<HTMLElement | null>(null)
  const [targetStatus, setTargetStatus] = useState<UserStatus | null>(null)
  const [updateStatus, { isLoading }] = useUpdateUserStatusMutation()
  const mayView = canManageUser(permissions, 'platform.users.view')

  const applyStatus = async () => {
    if (!targetStatus) return
    try {
      await updateStatus({ userId: user.id, status: targetStatus }).unwrap()
      enqueueSnackbar(`User ${targetStatus === 'active' ? 'activated' : targetStatus === 'suspended' ? 'suspended' : 'disabled'} successfully.`, { variant: 'success' })
      setTargetStatus(null)
    } catch (error) {
      const result = getUserApiError(error, 'Unable to update this user.')
      if (result.status === 403) navigate('/errors/403', { replace: true })
      else if (result.status === 401) navigate('/login', { replace: true })
      else enqueueSnackbar(result.message, { variant: 'error' })
    }
  }

  return (
    <>
      <Tooltip title={`Actions for ${user.name}`}>
        <IconButton aria-label={`Actions for ${user.name}`} size="small" onClick={(event) => setAnchor(event.currentTarget)}>
          <MoreVertOutlinedIcon fontSize="small" />
        </IconButton>
      </Tooltip>
      <Menu anchorEl={anchor} open={Boolean(anchor)} onClose={() => setAnchor(null)}>
        {mayView && choices.filter(({ status }) => status !== user.status).map(({ status, label, icon: Icon }) => (
          <MenuItem key={status} onClick={() => { setAnchor(null); setTargetStatus(status) }}>
            <ListItemIcon><Icon fontSize="small" /></ListItemIcon><ListItemText>{label}</ListItemText>
          </MenuItem>
        ))}
      </Menu>
      {targetStatus && (
        <ConfirmDialog
          open
          title={`${targetStatus === 'active' ? 'Activate' : targetStatus === 'suspended' ? 'Suspend' : 'Disable'} user?`}
          description={`This will change ${user.name}'s account status to ${targetStatus}.`}
          confirmLabel={`${targetStatus === 'active' ? 'Activate' : targetStatus === 'suspended' ? 'Suspend' : 'Disable'} user`}
          loading={isLoading}
          onClose={() => setTargetStatus(null)}
          onConfirm={() => void applyStatus()}
        />
      )}
    </>
  )
}
