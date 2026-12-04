import { Box, Breadcrumbs, Link, Stack, Typography } from '@mui/material'
import type { ReactNode } from 'react'
import { Link as RouterLink } from 'react-router-dom'

export interface BreadcrumbItem {
  label: string
  to?: string
}

interface PageHeaderProps {
  title: string
  description?: string
  breadcrumbs?: BreadcrumbItem[]
  action?: ReactNode
}

export function PageHeader({ title, description, breadcrumbs, action }: PageHeaderProps) {
  return (
    <Stack direction={{ xs: 'column', sm: 'row' }} alignItems={{ xs: 'stretch', sm: 'flex-end' }} justifyContent="space-between" gap={2} mb={3}>
      <Box>
        {breadcrumbs && breadcrumbs.length > 0 && (
          <Breadcrumbs aria-label="Breadcrumbs" sx={{ mb: 1.25, fontSize: 12 }}>
            {breadcrumbs.map((item, index) => (
              item.to && index < breadcrumbs.length - 1
                ? <Link key={`${item.label}-${index}`} component={RouterLink} to={item.to} underline="hover" color="text.secondary">{item.label}</Link>
                : <Typography key={`${item.label}-${index}`} color="text.secondary" sx={{ fontSize: 12 }}>{item.label}</Typography>
            ))}
          </Breadcrumbs>
        )}
        <Typography variant="h2">{title}</Typography>
        {description && <Typography color="text.secondary" sx={{ mt: 0.75 }}>{description}</Typography>}
      </Box>
      {action}
    </Stack>
  )
}
