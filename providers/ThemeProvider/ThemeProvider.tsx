"use client";

import { createContext, useMemo, useState } from "react";
import { createTheme, ThemeProvider } from "@mui/material";
import type { PaletteMode } from "@mui/material";
const ThemeContext = createContext<ThemeContextProps | null>(null);
interface ThemeProviderProps {
  children: React.ReactNode;
  initial: "light" | "dark";
}
interface ThemeContextProps {
  theme: string;
  setTheme: (theme: PaletteMode) => void;
}

const CustomThemeProvider = ({ children, initial }: ThemeProviderProps) => {
  const [theme, setTheme] = useState<PaletteMode>(initial);
  const changeTheme = (newTheme: PaletteMode) => {
    document.cookie = `theme=${newTheme}; path=/; max-age=${60 * 60 * 24 * 365}`;
    setTheme(newTheme);
  };
  const colorPalette = useMemo(() => {
    return createTheme({
      palette: {
        mode: theme,
      },
    });
  }, [theme]);
  return (
    <ThemeContext.Provider value={{ theme: theme, setTheme: changeTheme }}>
      <ThemeProvider theme={colorPalette}>{children}</ThemeProvider>
    </ThemeContext.Provider>
  );
};

export { CustomThemeProvider, ThemeContext };
