import { ErrorAlert } from '../../components/feedback/ErrorAlert'

export function ReportQueryErrors({
  overviewError,
  dashboardError,
  onRetry,
}: {
  overviewError: boolean
  dashboardError: boolean
  onRetry: () => void
}) {
  if (!overviewError && !dashboardError) return null
  return (
    <ErrorAlert
      message="Some platform report data could not be refreshed. Available results may be incomplete."
      onRetry={onRetry}
    />
  )
}
