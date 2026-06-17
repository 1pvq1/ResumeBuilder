/* eslint-disable react-refresh/only-export-components */
import { ThemeProvider as MuiThemeProvider } from "@mui/material/styles";
import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import type { ColorMode, ThemeId } from "../../content/types";
import { createMuiTheme } from "./muiTheme";
import {
  clampDarkness,
  getBrowserThemeStorage,
  readThemePreference,
  writeThemePreference,
  type ThemeStorage,
} from "./storage";
import type { ThemePreference } from "./types";

interface ThemeContextValue extends ThemePreference {
  setThemeId: (themeId: ThemeId) => void;
  setMode: (mode: ColorMode) => void;
  setDarkness: (darkness: number) => void;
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
      setMode: (mode) =>
        setPreference((current) => ({
          ...current,
          mode,
          darkness:
            mode === "dark"
              ? current.darkness < 28
                ? 72
                : current.darkness
              : current.darkness > 72
                ? 16
                : current.darkness,
        })),
      setDarkness: (darkness) =>
        setPreference((current) => ({
          ...current,
          darkness: clampDarkness(darkness),
        })),
    }),
    [preference],
  );

  const muiTheme = useMemo(() => createMuiTheme(preference), [preference]);
  const themeStyle = useMemo(
    () => ({
      "--theme-darkness": String(preference.darkness),
      "--theme-brightness": preference.mode === "dark"
        ? `${Math.max(0.82, 1 - preference.darkness * 0.0012)}`
        : `${Math.max(0.76, 1 - preference.darkness * 0.0024)}`,
    }) as CSSProperties,
    [preference.darkness, preference.mode],
  );

  return (
    <ThemePreferenceContext.Provider value={value}>
      <MuiThemeProvider theme={muiTheme}>
        <div
          className="theme-scope"
          data-theme={preference.themeId}
          data-mode={preference.mode}
          style={themeStyle}
        >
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
