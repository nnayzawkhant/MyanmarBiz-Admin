import { useMemo } from 'react'
import { useTheme } from '@mui/material/styles'
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts'
import { ReportEmptyState } from './ReportEmptyState'
import { ReportSection } from './ReportSection'
import { subscriptionStatusLabels } from '../reportConstants'
import { formatReportNumber } from '../reportUtils'

export function SubscriptionChart({ statuses }: { statuses: Record<string, number> }) {
  const theme = useTheme()
  const data = useMemo(() => Object.entries(statuses)
    .map(([status, count]) => ({ status, name: subscriptionStatusLabels[status] ?? status, count }))
    .filter(({ count }) => count > 0), [statuses])
  const colors = [
    theme.palette.primary.main,
    theme.palette.success.main,
    theme.palette.warning.main,
    theme.palette.error.main,
    theme.palette.info.main,
    theme.palette.secondary.main,
  ]

  return (
    <ReportSection title="Current subscriptions by status" description="Current platform snapshot from the dashboard API; not a historical series.">
      {data.length === 0
        ? <ReportEmptyState />
        : (
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie data={data} dataKey="count" nameKey="name" outerRadius={95} label={({ name, value }) => `${name}: ${formatReportNumber(Number(value))}`}>
                {data.map((entry, index) => (
                  <Cell key={entry.status} fill={colors[index % colors.length] ?? theme.palette.primary.main} />
                ))}
              </Pie>
              <Tooltip formatter={(value) => formatReportNumber(Number(value))} />
            </PieChart>
          </ResponsiveContainer>
        )}
    </ReportSection>
  )
}
