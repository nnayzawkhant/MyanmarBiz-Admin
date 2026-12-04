import type { ReactNode } from 'react'
import { SectionCard } from '../../../components/common/SectionCard'

export function ReportSection({
  title,
  description,
  children,
}: {
  title: string
  description?: string
  children: ReactNode
}) {
  return <SectionCard title={title} subtitle={description}>{children}</SectionCard>
}
