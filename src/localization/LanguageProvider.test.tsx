// @vitest-environment jsdom
import { afterEach, describe, expect, it } from 'vitest'
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react'
import { LanguageProvider } from './LanguageProvider'
import { useLanguage } from './useLanguage'
import { formatDate } from '../utils/formatters'

afterEach(() => {
  cleanup()
  window.localStorage.clear()
  document.documentElement.lang = 'en'
})

function LanguagePreview() {
  const { language, toggleLanguage } = useLanguage()
  return (
    <>
      <button type="button" aria-label={language === 'en' ? 'Switch to Burmese' : 'Switch to English'} onClick={toggleLanguage}>
        {language === 'en' ? 'မြန်မာ' : 'English'}
      </button>
      <nav>Shops</nav>
      <main>Dashboard</main>
    </>
  )
}

describe('admin language selection', () => {
  it('restores the saved language, translates navigation and page text, and persists the next selection', async () => {
    window.localStorage.setItem('myanmarbiz.admin.language', 'my')

    render(
      <LanguageProvider>
        <LanguagePreview />
      </LanguageProvider>,
    )

    await waitFor(() => {
      expect(screen.getByText('ဆိုင်များ')).toBeTruthy()
      expect(screen.getByText('ဒက်ရှ်ဘုတ်')).toBeTruthy()
      expect(document.documentElement.lang).toBe('my')
    })

    fireEvent.click(screen.getByRole('button', { name: 'အင်္ဂလိပ်ဘာသာသို့ ပြောင်းရန်' }))

    await waitFor(() => {
      expect(screen.getByText('Shops')).toBeTruthy()
      expect(screen.getByText('Dashboard')).toBeTruthy()
      expect(window.localStorage.getItem('myanmarbiz.admin.language')).toBe('en')
    })
  })

  it('formats dates using the active Burmese locale', () => {
    document.documentElement.lang = 'my'

    expect(formatDate('2026-11-21')).toContain('၂၀၂၆')
  })
})
