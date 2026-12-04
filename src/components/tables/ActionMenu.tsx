import { useState } from 'react'
import { IconButton, ListItemIcon, ListItemText, Menu, MenuItem } from '@mui/material'
import MoreHorizOutlinedIcon from '@mui/icons-material/MoreHorizOutlined'
import type { ComponentType } from 'react'
import type { SvgIconProps } from '@mui/material/SvgIcon'

export interface RowAction {
  label: string
  onClick: () => void
  icon?: ComponentType<SvgIconProps>
  disabled?: boolean
  destructive?: boolean
}

export function ActionMenu({ actions, label = 'More actions' }: { actions: RowAction[]; label?: string }) {
  const [anchor, setAnchor] = useState<HTMLElement | null>(null)

  return (
    <>
      <IconButton aria-label={label} aria-haspopup="menu" onClick={(event) => setAnchor(event.currentTarget)} size="small">
        <MoreHorizOutlinedIcon />
      </IconButton>
      <Menu anchorEl={anchor} open={Boolean(anchor)} onClose={() => setAnchor(null)}>
        {actions.map(({ label: actionLabel, onClick, icon: Icon, disabled, destructive }) => (
          <MenuItem
            key={actionLabel}
            disabled={disabled}
            onClick={() => {
              setAnchor(null)
              onClick()
            }}
            sx={destructive ? { color: 'error.main' } : undefined}
          >
            {Icon && <ListItemIcon><Icon fontSize="small" /></ListItemIcon>}
            <ListItemText>{actionLabel}</ListItemText>
          </MenuItem>
        ))}
      </Menu>
    </>
  )
}
