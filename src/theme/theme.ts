import { createTheme } from '@mui/material/styles'
import { components } from './components'
import { palette } from './palette'
import { designTokens } from './tokens'
import { typography } from './typography'

export const theme = createTheme({
  palette,
  typography,
  spacing: designTokens.spacingUnit,
  shape: { borderRadius: designTokens.radius.medium },
  components,
})
