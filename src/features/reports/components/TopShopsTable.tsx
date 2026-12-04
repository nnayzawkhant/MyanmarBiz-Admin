import { ReportEmptyState } from './ReportEmptyState'
import { ReportSection } from './ReportSection'

export function TopShopsTable() {
  return (
    <ReportSection title="Top shops">
      <ReportEmptyState message="The platform report API does not provide a shop ranking aggregate. No ranking is inferred from shop operational sales." />
    </ReportSection>
  )
}
