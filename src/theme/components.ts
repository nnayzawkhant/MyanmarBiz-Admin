import type { Components, Theme } from '@mui/material/styles'
import { designTokens } from './tokens'

export const components: Components<Theme> = {
  MuiButton: {
    styleOverrides: {
      root: {
        minHeight: 40,
        borderRadius: 10,
        paddingInline: 16,
        boxShadow: 'none',
        '&:hover': { boxShadow: 'none' },
      },
      sizeSmall: { minHeight: 34, borderRadius: 8, paddingInline: 12 },
      contained: { '&:hover': { backgroundColor: '#104a35' } },
    },
  },
  MuiIconButton: {
    styleOverrides: {
      root: { borderRadius: 10 },
    },
  },
  MuiOutlinedInput: {
    styleOverrides: {
      root: {
        borderRadius: 10,
        backgroundColor: '#ffffff',
        '& .MuiOutlinedInput-notchedOutline': { borderColor: '#dfe6ef' },
        '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: '#9bcbb7' },
        '&.Mui-focused .MuiOutlinedInput-notchedOutline': { borderWidth: 1.5 },
      },
      input: { paddingBlock: 12 },
    },
  },
  MuiInputLabel: {
    styleOverrides: { root: { fontWeight: 500 } },
  },
  MuiCard: {
    styleOverrides: {
      root: {
        border: '1px solid #e9eef5',
        borderRadius: 14,
        boxShadow: designTokens.shadow.card,
      },
    },
  },
  MuiPaper: {
    styleOverrides: {
      rounded: { borderRadius: 14 },
    },
  },
  MuiDialog: {
    styleOverrides: {
      paper: { borderRadius: 16, backgroundImage: 'none' },
    },
  },
  MuiTableCell: {
    styleOverrides: {
      head: {
        color: '#68756d',
        backgroundColor: '#f7f9fc',
        fontSize: '0.75rem',
        fontWeight: 700,
        letterSpacing: '0.035em',
        textTransform: 'uppercase',
      },
      root: { borderColor: '#e7e4da' },
    },
  },
  MuiAlert: {
    styleOverrides: {
      root: { borderRadius: 12 },
    },
  },
  MuiSnackbarContent: {
    styleOverrides: {
      root: { borderRadius: 12, boxShadow: designTokens.shadow.menu, fontWeight: 600 },
    },
  },
}
