import { ReportEmptyState } from './ReportEmptyState'
import { ReportSection } from './ReportSection'
import { formatReportNumber } from '../reportUtils'

export function ShopStatusChart({
  shops,
}: {
  shops?: { total: number; active: number; pending: number; suspended: number }
}) {
  return (
    <ReportSection title="Current shop status" description="Current counts from the platform dashboard; not historical status snapshots.">
      {!shops
        ? <ReportEmptyState message="Shop status counts are unavailable." />
        : (
          <ul>
            <li>Total shops: {formatReportNumber(shops.total)}</li>
            <li>Active: {formatReportNumber(shops.active)}</li>
            <li>Pending: {formatReportNumber(shops.pending)}</li>
            <li>Suspended: {formatReportNumber(shops.suspended)}</li>
          </ul>
        )}
    </ReportSection>
  )
}
