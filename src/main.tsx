import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Provider } from 'react-redux'
import { SnackbarProvider } from 'notistack'
import { ThemeProvider } from '@mui/material/styles'
import CssBaseline from '@mui/material/CssBaseline'
import { store } from './app/store'
import { AppRouter } from './app/router'
import { AuthInitializer } from './routes/AuthInitializer'
import { AppErrorBoundary } from './components/feedback/AppErrorBoundary'
import { theme } from './theme/theme'
import { LanguageProvider } from './localization/LanguageProvider'
import { LocalizedProviders } from './localization/LocalizedProviders'
import './index.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <LanguageProvider>
      <AppErrorBoundary>
        <Provider store={store}>
          <ThemeProvider theme={theme}>
            <CssBaseline />
            <LocalizedProviders>
              <SnackbarProvider maxSnack={4} autoHideDuration={4500} preventDuplicate>
                <AuthInitializer>
                  <AppRouter />
                </AuthInitializer>
              </SnackbarProvider>
            </LocalizedProviders>
          </ThemeProvider>
        </Provider>
      </AppErrorBoundary>
    </LanguageProvider>
  </StrictMode>,
)
