// web/src/theme.ts
import { createTheme, alpha } from '@mui/material/styles';

declare module '@mui/material/Button' {
  interface ButtonPropsVariantOverrides {
    soft: true; // custom variant
  }
}

const SECONDARY = '#640D5F'; // purple
const PRIMARY = '#0D1164'; // deep indigo/blue-accent

// Reusable tints
const focusRing = alpha(PRIMARY, 0.32);
const softBg = alpha(PRIMARY, 0.12);
const softHover = alpha(PRIMARY, 0.18);
const drawerBg = alpha(PRIMARY, 0.06);
const selectedBg = alpha(PRIMARY, 0.1);

export const theme = createTheme({
  palette: {
    mode: 'light',
    primary: { main: PRIMARY },
    secondary: { main: SECONDARY },
    background: {
      default: '#faf7fb',
      paper: '#ffffff',
    },
    divider: alpha(PRIMARY, 0.12),
  },
  shape: { borderRadius: 12 },
  typography: {
    fontFamily: `"Inter", "Roboto", "Helvetica", "Arial", sans-serif`,
    button: { textTransform: 'none', fontWeight: 600, letterSpacing: 0.2 },
  },
  components: {
    // Global resets
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          backgroundImage:
            'radial-gradient(1000px 600px at -10% -20%, rgba(100,13,95,0.06), transparent), radial-gradient(800px 500px at 120% -10%, rgba(100,13,95,0.05), transparent)',
        },
      },
    },

    // Buttons
    MuiButton: {
      defaultProps: {
        disableElevation: true,
        size: 'medium',
        variant: 'contained',
        color: 'primary',
      },
      styleOverrides: {
        root: {
          borderRadius: 12,
          paddingInline: 18,
          paddingBlock: 10,
          '&.Mui-focusVisible': {
            boxShadow: `0 0 0 3px ${focusRing}`,
          },
        },
        outlined: {
          borderWidth: 2,
          '&:hover': { borderWidth: 2 },
        },
        sizeSmall: { paddingInline: 14, paddingBlock: 8 },
        sizeLarge: { paddingInline: 22, paddingBlock: 12 },
      },
      variants: [
        {
          // “soft” brand-tinted background
          props: { variant: 'soft' as any, color: 'primary' },
          style: {
            color: '#3f0c57',
            backgroundColor: softBg,
            '&:hover': { backgroundColor: softHover },
          },
        },
        {
          props: { variant: 'soft' as any, color: 'secondary' },
          style: {
            color: '#0b124f',
            backgroundColor: alpha(SECONDARY, 0.12),
            '&:hover': { backgroundColor: alpha(SECONDARY, 0.18) },
          },
        },
      ],
    },

    // Inputs use purple focus border
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
            borderColor: PRIMARY,
            borderWidth: 2,
          },
        },
      },
    },

    // Links default to primary
    MuiLink: {
      styleOverrides: {
        root: { color: PRIMARY },
      },
    },

    // Drawer (sidebar) subtle purple tint
    MuiDrawer: {
      styleOverrides: {
        paper: {
          backgroundColor: drawerBg,
          backgroundImage: 'none',
          borderRight: `1px solid ${alpha(PRIMARY, 0.12)}`,
        },
      },
    },

    // Selected nav item highlight
    MuiListItemButton: {
      styleOverrides: {
        root: {
          borderRadius: 10,
          marginInline: 8,
          '&.Mui-selected, &.Mui-selected:hover': {
            backgroundColor: selectedBg,
          },
        },
      },
    },
  },
});
