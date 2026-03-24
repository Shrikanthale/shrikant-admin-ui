import { alpha, createTheme } from '@mui/material/styles'

export const getAppTheme = (mode) =>
  createTheme({
    palette: {
      mode,
      primary: { main: mode === 'dark' ? '#8b7bff' : '#5b43ff' },
      secondary: { main: '#1ec8ff' },
      background: {
        default: mode === 'dark' ? '#090b12' : '#f5f7ff',
        paper: mode === 'dark' ? '#111420' : '#ffffff',
      },
      success: { main: '#24d58b' },
      warning: { main: '#f1ae3a' },
      error: { main: '#f95474' },
    },
    shape: { borderRadius: 16 },
    typography: {
      fontFamily: "'Inter','Segoe UI',sans-serif",
      h4: { fontWeight: 700, letterSpacing: '-0.03em' },
      h5: { fontWeight: 650, letterSpacing: '-0.02em' },
      h6: { fontWeight: 650 },
      subtitle2: { fontWeight: 600, letterSpacing: '0.02em' },
    },
    components: {
      MuiPaper: {
        styleOverrides: {
          root: ({ theme }) => ({
            backgroundImage: 'none',
            border: `1px solid ${alpha(theme.palette.common.white, theme.palette.mode === 'dark' ? 0.08 : 0.4)}`,
            backdropFilter: 'blur(20px)',
          }),
        },
      },
      MuiCard: {
        styleOverrides: {
          root: ({ theme }) => ({
            boxShadow:
              theme.palette.mode === 'dark'
                ? '0 12px 28px rgba(0,0,0,0.35)'
                : '0 12px 28px rgba(18,25,62,0.12)',
          }),
        },
      },
      MuiButton: {
        styleOverrides: {
          root: ({ theme }) => ({
            borderRadius: 12,
            textTransform: 'none',
            fontWeight: 600,
            boxShadow: `0 8px 18px ${alpha(theme.palette.primary.main, 0.35)}`,
          }),
        },
      },
    },
  })
