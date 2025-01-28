import React, { createContext, useContext, useState, useMemo, useEffect } from 'react';
import { ThemeProvider as MuiThemeProvider } from '@mui/material/styles';
import { lightTheme, darkTheme, blueTheme } from '../style/themes';
import { ThemeContextType } from '../interface/ThemeContextType';

const themes = {
  light: lightTheme,
  dark: darkTheme,
  blue: blueTheme,
};

// Context inicializalasa az alapertelmezett ertekekkel (light tema es ures setTheme fuggveny).
const ThemeContext = createContext<ThemeContextType>({
  theme: 'light',
  setTheme: () => {},
});

// egyedi hook, amely a ThemeContext ertekeit teszi elerhetove.
export const useTheme = () => useContext(ThemeContext);

// ThemeProvider komponens, amely a temaval kapcsolatos logikat tartalmazza.
export function ThemeProvider({ children }: { children: React.ReactNode }) {
  // Allapot kezeles a tema nevehez. Alapertelmezetten a localStorage-bol olvas, ha van mentett ertek.
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light');

  // Hataskezelo, amely frissiti a localStorage-t es a body osztalyat, amikor a tema valtozik.
  useEffect(() => {
    localStorage.setItem('theme', theme); // Tema mentese a localStorage-ba.
    document.body.className = `${theme}-theme`; // Body osztalyanak beallitasa a tema neve alapjan.
  }, [theme]);

  // Memoizalt temaobjektum, amelyet az MUI ThemeProvider-nek adunk at.
  const themeObject = useMemo(() => themes[theme] || themes.light, [theme]);

  // Memoizalt context ertek, amely tartalmazza az aktualis temat es a setTheme fuggvenyt.
  const contextValue = useMemo(() => ({ theme, setTheme }), [theme]);

  // aktualis temat atadja a gyerek komponenseknek
  return (
    <ThemeContext.Provider value={contextValue}>
      <MuiThemeProvider theme={themeObject}>{children}</MuiThemeProvider>
    </ThemeContext.Provider>
  );
}
