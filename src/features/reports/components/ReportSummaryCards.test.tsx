// @vitest-environment jsdom
import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { ReportSummaryCards } from './ReportSummaryCards'

afterEach(cleanup)

describe('ReportSummaryCards', () => {
  it('renders only metrics supplied by the platform APIs', () => {
    render(
      <ReportSummaryCards
        overview={{
          from: '2026-01-01',
          to: '2026-01-31',
          shops_created: 3,
          users_registered: 5,
          subscriptions_by_status: {},
        }}
        dashboard={{
          shops: { total: 40, active: 32, pending: 4, suspended: 2 },
          subscriptions: { active: 12, trial: 3 },
        }}
        loading={false}
      />,
    )

    expect(screen.getByText('Total shops')).toBeTruthy()
    expect(screen.getByText('40')).toBeTruthy()
    expect(screen.getByText('New shops in period')).toBeTruthy()
    expect(screen.getByText('3')).toBeTruthy()
    expect(screen.getByText('Current subscriptions')).toBeTruthy()
    expect(screen.getByText('15')).toBeTruthy()
  })

  it('shows loading placeholders before report values are available', () => {
    const { container } = render(<ReportSummaryCards loading overview={undefined} dashboard={undefined} />)
    expect(container.querySelectorAll('.MuiSkeleton-root').length).toBeGreaterThan(0)
    expect(screen.queryByText('0')).toBeNull()
  })
})
