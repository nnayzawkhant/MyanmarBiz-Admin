import type { ReactNode } from 'react'
import { Navigate } from 'react-router-dom'
import { PageContainer } from '../../components/common/PageContainer'
import { PageHeader } from '../../components/common/PageHeader'
import { ReportFilters } from '../../features/reports/components/ReportFilters'
import { usePlatformReportData } from './usePlatformReportData'
import { ReportQueryErrors } from './ReportQueryErrors'
import { ErrorState } from '../../components/feedback/ErrorState'

export function ReportPageFrame({
  title,
  children,
}: {
  title: string
  children: (data: ReturnType<typeof usePlatformReportData>) => ReactNode
}) {
  const data = usePlatformReportData()
  if (!data.allowed) return <Navigate to="/errors/403" replace />
  if (data.unauthenticated) return <Navigate to="/login" replace />
  if (data.forbidden) return <Navigate to="/errors/403" replace />
  if (data.unavailable) {
    return <ErrorState title="Reports unavailable" message="Unable to load platform analytics." onRetry={data.retry} />
  }

  return (
    <PageContainer>
      <PageHeader
        title={title}
        description="Monitor platform growth, subscription revenue and business performance."
        breadcrumbs={[{ label: 'Dashboard', to: '/dashboard' }, { label: 'Reports & Analytics', to: '/reports' }, { label: title }]}
      />
      <ReportFilters key={`${data.range.from}:${data.range.to}`} value={data.range} onApply={data.applyRange} />
      <ReportQueryErrors
        overviewError={data.overviewError}
        dashboardError={data.dashboardError}
        onRetry={data.retry}
      />
      {children(data)}
    </PageContainer>
  )
}
