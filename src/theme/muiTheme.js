import { createTheme } from '@mui/material/styles';

export const muiTheme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#6b4423',
      dark: '#4e3119',
      light: '#8c5e35',
      contrastText: '#ffffff'
    },
    secondary: {
      main: '#1f2937'
    },
    background: {
      default: '#faf8f5',
      paper: '#ffffff'
    },
    success: {
      main: '#15803d'
    },
    warning: {
      main: '#b45309'
    },
    error: {
      main: '#b91c1c'
    }
  },
  shape: {
    borderRadius: 10
  },
  typography: {
    fontFamily: 'system-ui, -apple-system, "Segoe UI", Arial, sans-serif'
  }
});