import { ReportEmptyState } from './ReportEmptyState'
import { ReportSection } from './ReportSection'

export function PaymentStatusChart() {
  return (
    <ReportSection title="Subscription payment status">
      <ReportEmptyState message="A platform payment analytics endpoint is not available. Shop customer-order and POS payments are not included." />
    </ReportSection>
  )
}
