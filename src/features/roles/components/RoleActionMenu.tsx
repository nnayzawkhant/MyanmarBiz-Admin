import { useState } from 'react'
import { IconButton, ListItemIcon, ListItemText, Menu, MenuItem, Tooltip } from '@mui/material'
import MoreVertOutlinedIcon from '@mui/icons-material/MoreVertOutlined'
import EditOutlinedIcon from '@mui/icons-material/EditOutlined'
import DeleteOutlineOutlinedIcon from '@mui/icons-material/DeleteOutlineOutlined'
import { useNavigate } from 'react-router-dom'
import { useAppSelector } from '../../../app/hooks'
import { canManageRole, isProtectedRole, isRoleReadOnly } from '../roleSelectors'
import type { Role } from '../roleTypes'
import { RoleDeleteDialog } from './RoleDeleteDialog'

export function RoleActionMenu({ role }: { role: Role }) {
  const navigate = useNavigate()
  const state = useAppSelector((current) => current)
  const canManage = canManageRole(state, 'platform.roles.manage')
  const [anchor, setAnchor] = useState<HTMLElement | null>(null)
  const [deleting, setDeleting] = useState(false)

  return (
    <>
      <Tooltip title={`Actions for ${role.name}`}>
        <IconButton aria-label={`Actions for ${role.name}`} size="small" onClick={(event) => setAnchor(event.currentTarget)}>
          <MoreVertOutlinedIcon fontSize="small" />
        </IconButton>
      </Tooltip>
      <Menu anchorEl={anchor} open={Boolean(anchor)} onClose={() => setAnchor(null)}>
        {canManage && !isRoleReadOnly(role.slug) && (
          <MenuItem onClick={() => { setAnchor(null); navigate(`/roles/${role.id}/edit`) }}>
            <ListItemIcon><EditOutlinedIcon fontSize="small" /></ListItemIcon><ListItemText>Edit</ListItemText>
          </MenuItem>
        )}
        {canManage && !isProtectedRole(role.slug) && (
          <MenuItem onClick={() => { setAnchor(null); setDeleting(true) }}>
            <ListItemIcon><DeleteOutlineOutlinedIcon fontSize="small" /></ListItemIcon><ListItemText>Delete</ListItemText>
          </MenuItem>
        )}
      </Menu>
      {deleting && <RoleDeleteDialog role={role} onClose={() => setDeleting(false)} />}
    </>
  )
}
