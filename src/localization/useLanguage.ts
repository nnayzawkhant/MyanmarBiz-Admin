import { createContext, useContext } from 'react'
import type { AdminLanguage } from './translations'

interface LanguageContextValue {
  language: AdminLanguage
  toggleLanguage: () => void
}

export const LanguageContext = createContext<LanguageContextValue | null>(null)

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) throw new Error('useLanguage must be used within LanguageProvider')
  return context
}
