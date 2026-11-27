import { createTheme } from '@mui/material';

export type ColorMode = 'light' | 'dark';

export function buildTheme(mode: ColorMode) {
  const dark = mode === 'dark';
  return createTheme({
    palette: {
      mode,
      primary: dark ? { main: '#8b95ff', contrastText: '#0d111b' } : { main: '#3a45d6', contrastText: '#ffffff' },
      success: { main: dark ? '#4ade9a' : '#128f5a' },
      warning: { main: dark ? '#fbbf4a' : '#b87503' },
      error: { main: dark ? '#ff7a8a' : '#d6334a' },
      background: dark ? { default: '#0d111b', paper: '#151b2a' } : { default: '#eef0f6', paper: '#ffffff' },
      text: dark ? { primary: '#e8ebf5', secondary: '#9aa3bb' } : { primary: '#141a2b', secondary: '#5a6379' },
      divider: dark ? '#252d42' : '#e0e4ee',
    },
    shape: { borderRadius: 10 },
    typography: {
      fontFamily: '"Manrope", system-ui, -apple-system, "Segoe UI", Roboto, sans-serif',
      h5: { fontWeight: 700, letterSpacing: '-0.01em' },
      h6: { fontWeight: 700, letterSpacing: '-0.01em' },
      button: { textTransform: 'none', fontWeight: 600 },
    },
    components: {
      MuiPaper: { styleOverrides: { root: { backgroundImage: 'none' } } },
    },
  });
}
