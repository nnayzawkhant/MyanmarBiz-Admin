import { Stack } from '@mui/material'
import { ReportPageFrame } from './ReportPageFrame'
import { RevenueTrendChart } from '../../features/reports/components/RevenueTrendChart'
import { PlanPerformanceTable } from '../../features/reports/components/PlanPerformanceTable'

export function RevenueReportPage() {
  return (
    <ReportPageFrame title="Subscription Revenue">
      {() => (
        <Stack spacing={2.5}>
          <RevenueTrendChart />
          <PlanPerformanceTable />
        </Stack>
      )}
    </ReportPageFrame>
  )
}
