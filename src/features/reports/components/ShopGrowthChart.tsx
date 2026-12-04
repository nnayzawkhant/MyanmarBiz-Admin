import { ReportEmptyState } from './ReportEmptyState'
import { ReportSection } from './ReportSection'

export function ShopGrowthChart({ registrations }: { registrations?: number }) {
  return (
    <ReportSection title="Shop registrations" description="Aggregate registrations for the selected date range. The API does not provide daily or monthly history.">
      {registrations === undefined
        ? <ReportEmptyState message="Shop registration totals are unavailable." />
        : <ReportEmptyState message={`${registrations.toLocaleString()} new shop registration(s) in this period. Historical trend data is not available.`} />}
    </ReportSection>
  )
}
