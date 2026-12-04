// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { AuditLogFilters } from './AuditLogFilters'

afterEach(cleanup)

describe('AuditLogFilters', () => {
  it('applies only the supported filters with date-only values', async () => {
    const user = userEvent.setup()
    const onApply = vi.fn()
    render(<AuditLogFilters values={{}} onApply={onApply} onReset={vi.fn()} />)

    await user.type(screen.getByRole('textbox', { name: 'Action' }), 'shop.suspended')
    await user.type(screen.getByRole('textbox', { name: 'Module' }), 'shops')
    await user.type(screen.getByRole('textbox', { name: 'Actor user ID' }), '42')
    fireEvent.change(screen.getByLabelText('From'), { target: { value: '2026-11-01' } })
    fireEvent.change(screen.getByLabelText('To'), { target: { value: '2026-11-09' } })
    await user.click(screen.getByRole('button', { name: 'Apply filters' }))

    expect(onApply).toHaveBeenCalledWith({
      action: 'shop.suspended',
      module: 'shops',
      user_id: 42,
      from: '2026-11-01',
      to: '2026-11-09',
    })
  })

  it('rejects invalid date order before applying', async () => {
    const user = userEvent.setup()
    const onApply = vi.fn()
    render(<AuditLogFilters values={{}} onApply={onApply} onReset={vi.fn()} />)

    fireEvent.change(screen.getByLabelText('From'), { target: { value: '2026-11-10' } })
    fireEvent.change(screen.getByLabelText('To'), { target: { value: '2026-11-09' } })
    await user.click(screen.getByRole('button', { name: 'Apply filters' }))

    expect(onApply).not.toHaveBeenCalled()
    expect(screen.getByText(/start date is not later than the end date/)).toBeTruthy()
  })

  it('resets filters without offering unsupported edit or delete actions', async () => {
    const user = userEvent.setup()
    const onReset = vi.fn()
    render(<AuditLogFilters values={{ action: 'shop.created' }} onApply={vi.fn()} onReset={onReset} />)

    await user.click(screen.getByRole('button', { name: 'Reset filters' }))
    expect(onReset).toHaveBeenCalledOnce()
    expect(screen.queryByRole('button', { name: /delete|edit/i })).toBeNull()
  })
})
