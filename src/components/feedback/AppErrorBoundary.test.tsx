// @vitest-environment jsdom
import type { ReactElement } from 'react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { cleanup, render, screen } from '@testing-library/react'
import { AppErrorBoundary } from './AppErrorBoundary'

afterEach(cleanup)

function CrashingChild(): ReactElement {
  throw new Error('Internal exception details')
}

describe('AppErrorBoundary', () => {
  it('shows a safe recovery message without exposing exception details', () => {
    const consoleError = vi.spyOn(console, 'error').mockImplementation(() => undefined)
    try {
      render(<AppErrorBoundary><CrashingChild /></AppErrorBoundary>)

      expect(screen.getByText('Something went wrong')).toBeTruthy()
      expect(screen.getByText('Please try again or contact support if the problem continues.')).toBeTruthy()
      expect(screen.getByRole('button', { name: 'Reload page' })).toBeTruthy()
      expect(screen.queryByText('Internal exception details')).toBeNull()
    } finally {
      consoleError.mockRestore()
    }
  })
})
