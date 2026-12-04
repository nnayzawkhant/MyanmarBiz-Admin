import { ReportPageFrame } from './ReportPageFrame'
import { PaymentStatusChart } from '../../features/reports/components/PaymentStatusChart'

export function PaymentReportPage() {
  return (
    <ReportPageFrame title="Subscription Payments">
      {() => <PaymentStatusChart />}
    </ReportPageFrame>
  )
}
