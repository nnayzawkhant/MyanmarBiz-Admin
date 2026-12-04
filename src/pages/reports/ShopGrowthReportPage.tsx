import { Stack } from '@mui/material'
import { ReportPageFrame } from './ReportPageFrame'
import { ShopGrowthChart } from '../../features/reports/components/ShopGrowthChart'
import { ShopStatusChart } from '../../features/reports/components/ShopStatusChart'

export function ShopGrowthReportPage() {
  return (
    <ReportPageFrame title="Shop Growth">
      {({ overview, dashboard }) => (
        <Stack spacing={2.5}>
          <ShopGrowthChart registrations={overview?.shops_created} />
          <ShopStatusChart shops={dashboard?.shops} />
        </Stack>
      )}
    </ReportPageFrame>
  )
}
