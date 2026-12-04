import { ReportEmptyState } from './ReportEmptyState'
import { ReportSection } from './ReportSection'

export function PlanPerformanceTable() {
  return (
    <ReportSection title="Subscription plan performance">
      <ReportEmptyState message="The platform API does not provide subscriber counts, plan revenue, renewal rates, or churn by plan." />
    </ReportSection>
  )
}
