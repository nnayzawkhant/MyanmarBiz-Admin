import { ReportEmptyState } from './ReportEmptyState'
import { ReportSection } from './ReportSection'

export function RevenueTrendChart() {
  return (
    <ReportSection title="Subscription revenue trend">
      <ReportEmptyState message="The platform API does not provide subscription revenue aggregates or revenue history. Shop order gross sales are intentionally excluded." />
    </ReportSection>
  )
}
