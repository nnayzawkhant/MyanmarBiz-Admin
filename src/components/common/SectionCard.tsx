import { Card, CardContent, CardHeader, type CardProps } from '@mui/material'
import type { ReactNode } from 'react'

interface SectionCardProps extends CardProps {
  title?: string
  subtitle?: string
  action?: ReactNode
  children: ReactNode
}

export function SectionCard({ title, subtitle, action, children, ...props }: SectionCardProps) {
  return (
    <Card {...props}>
      {(title || subtitle || action) && <CardHeader title={title} subheader={subtitle} action={action} sx={{ pb: 1.5 }} />}
      <CardContent sx={{ pt: title || subtitle || action ? 0 : undefined }}>{children}</CardContent>
    </Card>
  )
}
