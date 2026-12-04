import { Box } from '@mui/material'
import InboxOutlinedIcon from '@mui/icons-material/InboxOutlined'
import { Typography } from '@mui/material'
import type { ComponentType, ReactNode } from 'react'
import type { SvgIconProps } from '@mui/material/SvgIcon'

interface EmptyStateProps {
  title: string
  description?: string
  icon?: ComponentType<SvgIconProps>
  action?: ReactNode
}

export function EmptyState({ title, description, icon: Icon = InboxOutlinedIcon, action }: EmptyStateProps) {
  return (
    <Box sx={{ minHeight: 250, display: 'grid', placeContent: 'center', justifyItems: 'center', textAlign: 'center', gap: 1.25, p: 3 }}>
      <Icon sx={{ color: 'text.disabled', fontSize: 38 }} aria-hidden="true" />
      <Typography variant="h5">{title}</Typography>
      {description && <Typography color="text.secondary" sx={{ maxWidth: 420 }}>{description}</Typography>}
      {action}
    </Box>
  )
}
