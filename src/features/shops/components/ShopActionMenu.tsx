import { useState } from 'react'
import { IconButton, ListItemIcon, ListItemText, Menu, MenuItem, Tooltip } from '@mui/material'
import MoreVertOutlinedIcon from '@mui/icons-material/MoreVertOutlined'
import EditOutlinedIcon from '@mui/icons-material/EditOutlined'
import CheckCircleOutlineOutlinedIcon from '@mui/icons-material/CheckCircleOutlineOutlined'
import BlockOutlinedIcon from '@mui/icons-material/BlockOutlined'
import DeleteOutlineOutlinedIcon from '@mui/icons-material/DeleteOutlineOutlined'
import { useNavigate } from 'react-router-dom'
import { useSnackbar } from 'notistack'
import { ConfirmDialog } from '../../../components/feedback/ConfirmDialog'
import { useAppSelector } from '../../../app/hooks'
import { useActivateShopMutation, useDeleteShopMutation, useSuspendShopMutation } from '../shopApi'
import { canManageShop } from '../shopPermissions'
import type { Shop, ShopStatus } from '../shopTypes'

type ConfirmAction = 'activate' | 'suspend' | 'deactivate'

interface ShopActionMenuProps {
  shop: Shop
}

const actionText: Record<ConfirmAction, { title: string; description: string; confirm: string; success: string }> = {
  activate: {
    title: 'Activate shop?',
    description: 'This will activate the shop and make it available according to platform policies.',
    confirm: 'Activate shop',
    success: 'Shop activated successfully.',
  },
  suspend: {
    title: 'Suspend shop?',
    description: 'The shop will be suspended and its access may be restricted.',
    confirm: 'Suspend shop',
    success: 'Shop suspended successfully.',
  },
  deactivate: {
    title: 'Deactivate shop?',
    description: 'This deactivates the shop. The backend performs a soft delete; it is not permanently erased.',
    confirm: 'Deactivate shop',
    success: 'Shop deactivated successfully.',
  },
}

function getErrorStatus(error: unknown): number | undefined {
  if (typeof error !== 'object' || error === null || !('status' in error)) return undefined
  return typeof error.status === 'number' ? error.status : undefined
}

export function ShopActionMenu({ shop }: ShopActionMenuProps) {
  const navigate = useNavigate()
  const { enqueueSnackbar } = useSnackbar()
  const [anchor, setAnchor] = useState<HTMLElement | null>(null)
  const [confirmation, setConfirmation] = useState<ConfirmAction | null>(null)
  const [activate, activateState] = useActivateShopMutation()
  const [suspend, suspendState] = useSuspendShopMutation()
  const [deactivate, deactivateState] = useDeleteShopMutation()
  const state = useAppSelector((state) => state)
  const allow = (permission: string) => canManageShop(state, permission)
  const currentStatus = shop.status as ShopStatus
  const confirmLoading = activateState.isLoading || suspendState.isLoading || deactivateState.isLoading

  const closeMenu = () => setAnchor(null)

  const runAction = async () => {
    if (!confirmation) return
    const action = confirmation
    try {
      if (action === 'activate') await activate(shop.id).unwrap()
      if (action === 'suspend') await suspend(shop.id).unwrap()
      if (action === 'deactivate') await deactivate(shop.id).unwrap()
      enqueueSnackbar(actionText[action].success, { variant: 'success' })
      setConfirmation(null)
      if (action === 'deactivate') navigate('/shops', { replace: true })
    } catch (error) {
      const status = getErrorStatus(error)
      if (status === 403) navigate('/errors/403', { replace: true })
      else if (status === 401) navigate('/login', { replace: true })
      else enqueueSnackbar('Unable to update this shop. Please try again.', { variant: 'error' })
    }
  }

  return (
    <>
      <Tooltip title={`Actions for ${shop.name}`}>
        <IconButton
          aria-label={`Actions for ${shop.name}`}
          onClick={(event) => setAnchor(event.currentTarget)}
          size="small"
        >
          <MoreVertOutlinedIcon fontSize="small" />
        </IconButton>
      </Tooltip>
      <Menu anchorEl={anchor} open={Boolean(anchor)} onClose={closeMenu}>
        {allow('platform.shops.update') && (
          <MenuItem onClick={() => { closeMenu(); navigate(`/shops/${shop.id}/edit`) }}>
            <ListItemIcon><EditOutlinedIcon fontSize="small" /></ListItemIcon><ListItemText>Edit</ListItemText>
          </MenuItem>
        )}
        {allow('platform.shops.update') && currentStatus !== 'active' && (
          <MenuItem onClick={() => { closeMenu(); setConfirmation('activate') }}>
            <ListItemIcon><CheckCircleOutlineOutlinedIcon fontSize="small" /></ListItemIcon><ListItemText>Activate</ListItemText>
          </MenuItem>
        )}
        {allow('platform.shops.update') && currentStatus === 'active' && (
          <MenuItem onClick={() => { closeMenu(); setConfirmation('suspend') }}>
            <ListItemIcon><BlockOutlinedIcon fontSize="small" /></ListItemIcon><ListItemText>Suspend</ListItemText>
          </MenuItem>
        )}
        {allow('platform.shops.delete') && currentStatus !== 'inactive' && (
          <MenuItem onClick={() => { closeMenu(); setConfirmation('deactivate') }}>
            <ListItemIcon><DeleteOutlineOutlinedIcon fontSize="small" /></ListItemIcon><ListItemText>Deactivate</ListItemText>
          </MenuItem>
        )}
      </Menu>
      {confirmation && (
        <ConfirmDialog
          open
          title={actionText[confirmation].title}
          description={actionText[confirmation].description}
          confirmLabel={actionText[confirmation].confirm}
          loading={confirmLoading}
          onClose={() => setConfirmation(null)}
          onConfirm={() => void runAction()}
        />
      )}
    </>
  )
}
