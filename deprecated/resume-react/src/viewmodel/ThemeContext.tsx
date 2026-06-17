// src/viewmodel/ThemeContext.tsx
/* eslint-disable react-refresh/only-export-components */
import React, { createContext, useContext, useState, useEffect } from "react";

export type ThemeType = "minimal" | "cyberpunk" | "fluent" | "material";
export type ColorModeType = "light" | "dark";

interface ThemeContextProps {
  theme: ThemeType;
  mode: ColorModeType;
  setTheme: (theme: ThemeType) => void;
  toggleMode: () => void;
}

const ThemeContext = createContext<ThemeContextProps | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<ThemeType>(() => {
    return (localStorage.getItem("active-theme") as ThemeType) || "minimal";
  });

  const [mode, setMode] = useState<ColorModeType>(() => {
    return (localStorage.getItem("color-mode") as ColorModeType) || "dark";
  });

  const setTheme = (newTheme: ThemeType) => {
    setThemeState(newTheme);
    localStorage.setItem("active-theme", newTheme);
  };

  const toggleMode = () => {
    setMode((prev) => (prev === "dark" ? "light" : "dark"));
  };

  useEffect(() => {
    localStorage.setItem("color-mode", mode);
  }, [mode]);

  return (
    <ThemeContext.Provider value={{ theme, mode, setTheme, toggleMode }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useAppTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useAppTheme must be used within a ThemeProvider");
  }
  return context;
}
