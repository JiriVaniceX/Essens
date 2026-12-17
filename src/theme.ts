import { createTheme } from '@mui/material/styles';

/**
 * Theme ve stylu ESSENS – černobílý minimalismus, zlatý akcent,
 * patkové písmo v nadpisech a hranaté, uhlazené prvky.
 */
export const theme = createTheme({
  palette: {
    mode: 'light',
    primary: { main: '#1a1a1a', contrastText: '#ffffff' },
    secondary: { main: '#a8864f', light: '#d9c4a0', dark: '#7d6236', contrastText: '#ffffff' },
    background: { default: '#faf8f5', paper: '#ffffff' },
    text: { primary: '#1a1a1a', secondary: '#5c5c5c' },
    divider: '#e7e1d8',
    error: { main: '#b3261e' },
  },
  shape: { borderRadius: 4 },
  typography: {
    fontFamily: '"Montserrat", "Helvetica Neue", Arial, sans-serif',
    h1: { fontFamily: '"Playfair Display", Georgia, serif', fontWeight: 500, fontSize: 'clamp(2rem, 5vw, 3.25rem)', lineHeight: 1.15 },
    h2: { fontFamily: '"Playfair Display", Georgia, serif', fontWeight: 500, fontSize: 'clamp(1.6rem, 3.5vw, 2.25rem)', lineHeight: 1.2 },
    h3: { fontFamily: '"Playfair Display", Georgia, serif', fontWeight: 500, fontSize: '1.35rem' },
    overline: { letterSpacing: '0.2em', fontWeight: 600, fontSize: '0.75rem' },
    button: { textTransform: 'uppercase', letterSpacing: '0.12em', fontWeight: 600 },
  },
  components: {
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: { borderRadius: 2, paddingInline: 28, minHeight: 48 },
        outlined: { borderWidth: 1 },
      },
    },
    MuiButtonBase: {
      styleOverrides: {
        root: {
          '&.Mui-focusVisible': { outline: '2px solid #a8864f', outlineOffset: 3 },
        },
      },
    },
    MuiCard: {
      defaultProps: { elevation: 0 },
      styleOverrides: { root: { border: '1px solid #e7e1d8', borderRadius: 4 } },
    },
    MuiLinearProgress: {
      styleOverrides: {
        root: { height: 4, borderRadius: 2, backgroundColor: '#ece6dc' },
        bar: { backgroundColor: '#a8864f' },
      },
    },
  },
});
