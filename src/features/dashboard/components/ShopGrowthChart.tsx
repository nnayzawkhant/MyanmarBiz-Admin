import { Card, CardContent, Skeleton, Typography } from '@mui/material'
import { useTheme } from '@mui/material/styles'
import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { EmptyState } from '../../../components/common/EmptyState'
import { formatNumber } from '../../../utils/formatters'
import type { DashboardSeries } from '../dashboardTypes'

interface ShopGrowthChartProps {
  series?: DashboardSeries
  loading?: boolean
}

export function ShopGrowthChart({ series, loading = false }: ShopGrowthChartProps) {
  const theme = useTheme()
  const chartData = series?.labels.flatMap((label, index) => {
    const rawValue = series.values[index]
    if (rawValue === undefined) return []
    const shops = Number(rawValue)
    return Number.isFinite(shops) ? [{ month: label, shops }] : []
  }) ?? []

  return (
    <Card sx={{ height: '100%' }}>
      <CardContent sx={{ p: 1.75 }}>
        <Typography variant="h5">Shop growth</Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mt: 0.35, mb: 1.5 }}>
          New shops over time
        </Typography>
        {loading
          ? <Skeleton variant="rounded" height={260} />
          : chartData.length === 0
            ? <EmptyState title="No shop growth data available." description="Shop growth history is not included in the dashboard API response." />
            : (
              <ResponsiveContainer width="100%" height={220}>
                <LineChart data={chartData} margin={{ top: 8, right: 12, bottom: 4, left: 8 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#edf1f6" />
                  <XAxis dataKey="month" tickLine={false} axisLine={false} minTickGap={18} />
                  <YAxis allowDecimals={false} tickFormatter={(value: number) => formatNumber(value)} tickLine={false} axisLine={false} width={48} />
                  <Tooltip formatter={(value) => [formatNumber(typeof value === 'number' || typeof value === 'string' ? value : null), 'New shops']} />
                  <Line type="monotone" dataKey="shops" name="New shops" stroke={theme.palette.success.main} strokeWidth={2.5} dot={{ r: 3 }} activeDot={{ r: 5 }} />
                </LineChart>
              </ResponsiveContainer>
            )}
      </CardContent>
    </Card>
  )
}
