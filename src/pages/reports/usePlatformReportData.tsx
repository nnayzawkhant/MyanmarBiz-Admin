import { useCallback, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useAppSelector } from '../../app/hooks'
import { useGetDashboardQuery } from '../../features/dashboard/dashboardApi'
import { useGetPlatformReportOverviewQuery } from '../../features/reports/reportApi'
import { canViewPlatformReports } from '../../features/reports/reportSelectors'
import { getReportDateRange, isValidDateRange } from '../../features/reports/reportUtils'
import type { ReportDateRange } from '../../features/reports/reportTypes'
import { getHttpStatus } from '../../features/reports/reportErrors'

export interface PlatformReportPageData {
  range: ReportDateRange
  overview?: ReturnType<typeof useGetPlatformReportOverviewQuery>['data']
  dashboard?: ReturnType<typeof useGetDashboardQuery>['data']
  loading: boolean
  overviewError: boolean
  dashboardError: boolean
  applyRange: (range: ReportDateRange) => void
}

export function usePlatformReportData(): PlatformReportPageData & {
  allowed: boolean
  unauthenticated: boolean
  forbidden: boolean
  unavailable: boolean
  retry: () => void
  reportError: boolean
} {
  const [searchParams, setSearchParams] = useSearchParams()
  const allowed = canViewPlatformReports(useAppSelector((state) => state))
  const defaultRange = getReportDateRange('this_month')
  const fromParam = searchParams.get('from') ?? ''
  const toParam = searchParams.get('to') ?? ''
  const requestedRange = { from: fromParam, to: toParam }
  const range = isValidDateRange(requestedRange) ? requestedRange : defaultRange

  useEffect(() => {
    if (isValidDateRange({ from: fromParam, to: toParam })) return
    const next = new URLSearchParams(searchParams)
    next.set('from', defaultRange.from)
    next.set('to', defaultRange.to)
    setSearchParams(next, { replace: true })
  }, [defaultRange.from, defaultRange.to, fromParam, toParam, searchParams, setSearchParams])

  const reportQuery = useGetPlatformReportOverviewQuery(range, { skip: !allowed })
  const dashboardQuery = useGetDashboardQuery(undefined, { skip: !allowed })
  const refetchReport = reportQuery.refetch
  const refetchDashboard = dashboardQuery.refetch
  const applyRange = useCallback((nextRange: ReportDateRange) => {
    const next = new URLSearchParams(searchParams)
    next.set('from', nextRange.from)
    next.set('to', nextRange.to)
    setSearchParams(next)
  }, [searchParams, setSearchParams])
  const reportError = reportQuery.isError || dashboardQuery.isError
  const reportStatus = getHttpStatus(reportQuery.error)
  const dashboardStatus = getHttpStatus(dashboardQuery.error)
  const unauthenticated = reportStatus === 401 || dashboardStatus === 401
  const forbidden = reportStatus === 403 || dashboardStatus === 403
  const unavailable = reportQuery.isError && !reportQuery.data && dashboardQuery.isError && !dashboardQuery.data
  const retry = useCallback(() => {
    void refetchReport()
    void refetchDashboard()
  }, [refetchReport, refetchDashboard])

  return {
    allowed,
    unauthenticated,
    forbidden,
    unavailable,
    range,
    overview: reportQuery.data,
    dashboard: dashboardQuery.data,
    loading: reportQuery.isLoading || dashboardQuery.isLoading,
    overviewError: reportQuery.isError,
    dashboardError: dashboardQuery.isError,
    reportError,
    applyRange,
    retry,
  }
}
