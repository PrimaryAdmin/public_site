import { createTheme, responsiveFontSizes } from '@mui/material/styles';

// Bain-inspired palette: deep navy primary with a refined gold accent
// and warm off-white surfaces. Disciplined, executive, modern.
const palette = {
  primary: {
    main: '#0b1f3a',     // deep navy
    light: '#1a3357',
    dark: '#06132a',
    contrastText: '#ffffff',
  },
  secondary: {
    main: '#c9a96e',     // muted gold
    light: '#e0c590',
    dark: '#a4854a',
    contrastText: '#0b1f3a',
  },
  success: { main: '#2e7d32' },
  background: {
    default: '#ffffff',
    paper: '#ffffff',
  },
  text: {
    primary: '#0b1f3a',
    secondary: '#4a5468',
  },
  divider: 'rgba(11, 31, 58, 0.12)',
};

const sansStack = '"Inter", "Helvetica Neue", Arial, sans-serif';
const serifStack = '"Source Serif 4", "Source Serif Pro", Georgia, "Times New Roman", serif';

let theme = createTheme({
  palette,
  shape: { borderRadius: 4 },
  typography: {
    fontFamily: sansStack,
    h1: {
      fontFamily: serifStack,
      fontWeight: 400,
      letterSpacing: '-0.02em',
      lineHeight: 1.08,
      fontSize: 'clamp(2.5rem, 5vw, 4.5rem)',
    },
    h2: {
      fontFamily: serifStack,
      fontWeight: 400,
      letterSpacing: '-0.015em',
      lineHeight: 1.15,
      fontSize: 'clamp(2rem, 3.6vw, 3rem)',
    },
    h3: {
      fontFamily: serifStack,
      fontWeight: 400,
      letterSpacing: '-0.01em',
      lineHeight: 1.2,
      fontSize: 'clamp(1.6rem, 2.6vw, 2.25rem)',
    },
    h4: {
      fontFamily: sansStack,
      fontWeight: 600,
      letterSpacing: '-0.005em',
      lineHeight: 1.25,
      fontSize: '1.5rem',
    },
    h5: {
      fontFamily: sansStack,
      fontWeight: 600,
      lineHeight: 1.3,
      fontSize: '1.25rem',
    },
    h6: {
      fontFamily: sansStack,
      fontWeight: 600,
      lineHeight: 1.35,
      fontSize: '1.05rem',
    },
    subtitle1: { fontWeight: 500, lineHeight: 1.5 },
    body1: { fontSize: '1.0625rem', lineHeight: 1.7, color: palette.text.secondary },
    body2: { lineHeight: 1.65, color: palette.text.secondary },
    button: { textTransform: 'none', fontWeight: 600, letterSpacing: '0.01em' },
    overline: {
      fontSize: '0.75rem',
      letterSpacing: '0.18em',
      fontWeight: 600,
      textTransform: 'uppercase',
      color: palette.text.secondary,
    },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        html: { scrollBehavior: 'smooth' },
        body: { backgroundColor: palette.background.default, color: palette.text.primary },
        a: { color: 'inherit' },
        '::selection': { backgroundColor: '#c9a96e', color: '#0b1f3a' },
      },
    },
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: {
          borderRadius: 2,
          paddingInline: 22,
          paddingBlock: 11,
          fontSize: '0.95rem',
          '&.MuiButton-containedPrimary:hover': { backgroundColor: palette.primary.light },
          '&.MuiButton-outlinedPrimary': { borderColor: 'rgba(11, 31, 58, 0.3)' },
          '&.MuiButton-outlinedPrimary:hover': {
            borderColor: palette.primary.main,
            backgroundColor: 'rgba(11,31,58,0.04)',
          },
        },
      },
    },
    MuiContainer: { defaultProps: { maxWidth: 'lg' } },
    MuiPaper: {
      styleOverrides: {
        root: { backgroundImage: 'none' },
      },
    },
    MuiAppBar: {
      defaultProps: { elevation: 0, color: 'transparent' },
    },
    MuiLink: {
      defaultProps: { underline: 'hover' },
      styleOverrides: {
        root: { fontWeight: 500 },
      },
    },
    MuiDivider: {
      styleOverrides: {
        root: { borderColor: 'rgba(11, 31, 58, 0.1)' },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: { borderRadius: 2, fontWeight: 500 },
      },
    },
  },
});

theme = responsiveFontSizes(theme);

export default theme;
