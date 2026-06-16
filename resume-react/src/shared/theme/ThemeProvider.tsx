/* eslint-disable react-refresh/only-export-components */
import { ThemeProvider as MuiThemeProvider } from "@mui/material/styles";
import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { ColorMode, ThemeId } from "../../content/types";
import { createMuiTheme } from "./muiTheme";
import { getThemeCssVariables } from "./tokens";
import {
  getBrowserThemeStorage,
  readThemePreference,
  writeThemePreference,
  type ThemeStorage,
} from "./storage";
import type { ThemePreference } from "./types";

interface ThemeContextValue extends ThemePreference {
  setThemeId: (themeId: ThemeId) => void;
  setMode: (mode: ColorMode) => void;
  toggleMode: () => void;
}

const ThemePreferenceContext = createContext<ThemeContextValue | undefined>(undefined);

export function ThemePreferenceProvider({
  children,
  storage,
}: {
  children: ReactNode;
  storage?: ThemeStorage;
}) {
  const resolvedStorage = storage ?? getBrowserThemeStorage();
  const [preference, setPreference] = useState<ThemePreference>(() => readThemePreference(resolvedStorage));

  useEffect(() => {
    writeThemePreference(preference, resolvedStorage);

    if (typeof document !== "undefined") {
      document.documentElement.dataset.theme = preference.themeId;
      document.documentElement.dataset.mode = preference.mode;
    }
  }, [preference, resolvedStorage]);

  const value = useMemo<ThemeContextValue>(
    () => ({
      ...preference,
      setThemeId: (themeId) => setPreference((current) => ({ ...current, themeId })),
      setMode: (mode) => setPreference((current) => ({ ...current, mode })),
      toggleMode: () =>
        setPreference((current) => ({
          ...current,
          mode: current.mode === "dark" ? "light" : "dark",
        })),
    }),
    [preference],
  );

  const muiTheme = useMemo(() => createMuiTheme(preference), [preference]);
  const cssVariables = useMemo(() => getThemeCssVariables(preference), [preference]);

  return (
    <ThemePreferenceContext.Provider value={value}>
      <MuiThemeProvider theme={muiTheme}>
        <div className="theme-scope" data-theme={preference.themeId} data-mode={preference.mode} style={cssVariables}>
          {children}
        </div>
      </MuiThemeProvider>
    </ThemePreferenceContext.Provider>
  );
}

export function useThemePreference() {
  const context = useContext(ThemePreferenceContext);

  if (!context) {
    throw new Error("useThemePreference must be used within ThemePreferenceProvider.");
  }

  return context;
}
