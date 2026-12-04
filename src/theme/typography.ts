import type { ThemeOptions } from '@mui/material/styles'

export const typography: ThemeOptions['typography'] = {
  fontFamily: '"Inter", "Myanmar Text", "Noto Sans Myanmar", "Pyidaungsu", "Segoe UI", Arial, sans-serif',
  h1: { fontSize: '2rem', fontWeight: 750, letterSpacing: '-0.045em', lineHeight: 1.2 },
  h2: { fontSize: '1.6rem', fontWeight: 740, letterSpacing: '-0.035em', lineHeight: 1.25 },
  h3: { fontSize: '1.25rem', fontWeight: 700, letterSpacing: '-0.02em', lineHeight: 1.35 },
  h4: { fontSize: '1.1rem', fontWeight: 700, lineHeight: 1.4 },
  h5: { fontSize: '1rem', fontWeight: 700, lineHeight: 1.45 },
  h6: { fontSize: '0.9rem', fontWeight: 700, lineHeight: 1.45 },
  subtitle1: { fontSize: '0.94rem', fontWeight: 600, lineHeight: 1.5 },
  subtitle2: { fontSize: '0.83rem', fontWeight: 650, lineHeight: 1.45 },
  body1: { fontSize: '0.92rem', lineHeight: 1.6 },
  body2: { fontSize: '0.84rem', lineHeight: 1.55 },
  button: { fontSize: '0.84rem', fontWeight: 650, textTransform: 'none' },
  caption: { fontSize: '0.75rem', lineHeight: 1.45 },
}
