import { createTheme } from '@mui/material/styles';

export const lightTheme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#eb8f34',
    },
    secondary: {
      main: '#ff5722',
    },
    background: {
      default: '#fdfdfd',
      paper: '#ffffff',
    },
    text: {
      primary: '#333333',
    },
  },
  typography: {
    fontFamily: 'Arial, sans-serif',
  },
});

export const darkTheme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#90caf9',
    },
    secondary: {
      main: '#f48fb1',
    },
    background: {
      default: '#121212',
      paper: '#1c1c1c',
    },
    text: {
      primary: '#ffffff',
    },
  },
  typography: {
    fontFamily: 'Roboto, sans-serif',
  },
});

export const blueTheme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#0d47a1', // Sötétkék alapszín
    },
    secondary: {
      main: '#1e88e5', // Világoskék másodlagos szín
    },
    background: {
      default: 'linear-gradient(to right, #2196f3, #03a9f4)', // Kék gradient háttér
      paper: '#e3f2fd',
    },
    text: {
      primary: '#0d47a1', // Sötétkék szöveg
    },
  },
  typography: {
    fontFamily: 'Verdana, sans-serif',
  },
});
