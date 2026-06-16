import { createTheme } from "@mui/material/styles";
import type { ThemePreference } from "./types";
import { getThemeTokens } from "./tokens";

export function createMuiTheme(preference: ThemePreference) {
  const tokens = getThemeTokens(preference);

  return createTheme({
    palette: {
      mode: preference.mode,
      primary: {
        main: tokens.colors.accent,
        dark: tokens.colors.accentStrong,
        light: tokens.colors.accentSoft,
        contrastText: preference.mode === "dark" ? "#09101a" : "#ffffff",
      },
      background: {
        default: tokens.colors.background,
        paper: tokens.colors.surface,
      },
      text: {
        primary: tokens.colors.text,
        secondary: tokens.colors.textMuted,
      },
      divider: tokens.colors.border,
    },
    shape: {
      borderRadius: Number.parseInt(tokens.radius.medium, 10),
    },
    typography: {
      fontFamily: tokens.fonts.body,
      h1: { fontFamily: tokens.fonts.display, fontSize: "2.5rem", fontWeight: 800 },
      h2: { fontFamily: tokens.fonts.display, fontSize: "1.8rem", fontWeight: 700 },
      h3: { fontFamily: tokens.fonts.display, fontSize: "1.35rem", fontWeight: 700 },
      body1: { fontSize: "0.98rem", lineHeight: 1.65 },
      body2: { fontSize: "0.9rem", lineHeight: 1.6 },
      button: { textTransform: "none", fontWeight: 600 },
    },
  });
}
