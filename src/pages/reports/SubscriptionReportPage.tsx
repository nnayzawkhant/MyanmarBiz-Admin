import { Stack } from '@mui/material'
import { ReportPageFrame } from './ReportPageFrame'
import { SubscriptionChart } from '../../features/reports/components/SubscriptionChart'
import { PlanPerformanceTable } from '../../features/reports/components/PlanPerformanceTable'
import { ReportEmptyState } from '../../features/reports/components/ReportEmptyState'

export function SubscriptionReportPage() {
  return (
    <ReportPageFrame title="Subscriptions">
      {({ dashboard }) => (
        <Stack spacing={2.5}>
          {dashboard && <SubscriptionChart statuses={dashboard.subscriptions} />}
          <ReportEmptyState message="Subscription status totals are available from the dashboard. Historical renewal and churn trends are not provided." />
          <PlanPerformanceTable />
        </Stack>
      )}
    </ReportPageFrame>
  )
}
