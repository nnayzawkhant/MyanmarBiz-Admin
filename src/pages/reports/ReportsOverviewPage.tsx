import { Stack } from '@mui/material'
import { ReportPageFrame } from './ReportPageFrame'
import { ReportSummaryCards } from '../../features/reports/components/ReportSummaryCards'
import { ShopGrowthChart } from '../../features/reports/components/ShopGrowthChart'
import { ShopStatusChart } from '../../features/reports/components/ShopStatusChart'
import { SubscriptionChart } from '../../features/reports/components/SubscriptionChart'
import { RevenueTrendChart } from '../../features/reports/components/RevenueTrendChart'
import { PaymentStatusChart } from '../../features/reports/components/PaymentStatusChart'
import { TopShopsTable } from '../../features/reports/components/TopShopsTable'
import { PlanPerformanceTable } from '../../features/reports/components/PlanPerformanceTable'
import { ReportEmptyState } from '../../features/reports/components/ReportEmptyState'

export function ReportsOverviewPage() {
  return (
    <ReportPageFrame title="Reports & Analytics">
      {({ overview, dashboard, loading }) => (
        <Stack spacing={2.5}>
          <ReportSummaryCards overview={overview} dashboard={dashboard} loading={loading} />
          {!overview && !loading && <ReportEmptyState message="Date-filtered platform report metrics are unavailable." />}
          <Stack direction={{ xs: 'column', lg: 'row' }} spacing={2.5} alignItems="stretch">
            <Stack spacing={2.5} sx={{ flex: 1, minWidth: 0 }}>
              <RevenueTrendChart />
              <ShopGrowthChart registrations={overview?.shops_created} />
              <TopShopsTable />
              <PlanPerformanceTable />
            </Stack>
            <Stack spacing={2.5} sx={{ flex: 1, minWidth: 0 }}>
              <ShopStatusChart shops={dashboard?.shops} />
              <SubscriptionChart statuses={dashboard?.subscriptions ?? {}} />
              <PaymentStatusChart />
            </Stack>
          </Stack>
        </Stack>
      )}
    </ReportPageFrame>
  )
}
