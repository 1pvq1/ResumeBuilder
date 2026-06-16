import type { ThemeCssVariables, ThemePreference, ThemeTokenMap } from "./types";

const baseRadii = {
  small: "10px",
  medium: "16px",
  large: "24px",
};

const baseShadows = {
  panel: "0 20px 45px rgba(15, 23, 42, 0.08)",
  hover: "0 24px 60px rgba(15, 23, 42, 0.14)",
};

export const themeTokens: ThemeTokenMap = {
  minimal: {
    light: {
      colors: {
        background: "#f6f2e9",
        backgroundMuted: "#ece5d6",
        surface: "#fffdf8",
        surfaceStrong: "#f3ecde",
        text: "#1f2421",
        textMuted: "#5b625d",
        accent: "#445b4f",
        accentStrong: "#243229",
        accentSoft: "#dde6da",
        border: "#d8d0c0",
        borderStrong: "#b9ae98",
        focus: "#596f60",
      },
      gradients: {
        hero: "linear-gradient(135deg, rgba(68, 91, 79, 0.12), rgba(233, 224, 205, 0.8))",
      },
      shadow: baseShadows,
      radius: baseRadii,
      fonts: {
        body: '"Newsreader", "Noto Serif SC", "Georgia", serif',
        display: '"Outfit", "Noto Sans SC", sans-serif',
        mono: '"IBM Plex Mono", monospace',
      },
    },
    dark: {
      colors: {
        background: "#171914",
        backgroundMuted: "#20241d",
        surface: "#1f241d",
        surfaceStrong: "#273026",
        text: "#eef0e8",
        textMuted: "#bcc4b8",
        accent: "#b4c6a7",
        accentStrong: "#dce8d3",
        accentSoft: "#334032",
        border: "#394336",
        borderStrong: "#556250",
        focus: "#d9e5ca",
      },
      gradients: {
        hero: "linear-gradient(135deg, rgba(180, 198, 167, 0.15), rgba(39, 48, 38, 0.94))",
      },
      shadow: {
        panel: "0 24px 50px rgba(0, 0, 0, 0.35)",
        hover: "0 28px 70px rgba(0, 0, 0, 0.5)",
      },
      radius: baseRadii,
      fonts: {
        body: '"Newsreader", "Noto Serif SC", "Georgia", serif',
        display: '"Outfit", "Noto Sans SC", sans-serif',
        mono: '"IBM Plex Mono", monospace',
      },
    },
  },
  cyberpunk: {
    light: {
      colors: {
        background: "#eef6ff",
        backgroundMuted: "#dfeeff",
        surface: "#ffffff",
        surfaceStrong: "#f1f7ff",
        text: "#112233",
        textMuted: "#4c6170",
        accent: "#007ad9",
        accentStrong: "#d30073",
        accentSoft: "#dbf7ff",
        border: "#b7d0e2",
        borderStrong: "#6299c2",
        focus: "#ff006f",
      },
      gradients: {
        hero: "linear-gradient(135deg, rgba(0, 122, 217, 0.14), rgba(211, 0, 115, 0.12))",
      },
      shadow: baseShadows,
      radius: baseRadii,
      fonts: {
        body: '"Space Grotesk", "Noto Sans SC", sans-serif',
        display: '"JetBrains Mono", "Noto Sans SC", monospace',
        mono: '"JetBrains Mono", monospace',
      },
    },
    dark: {
      colors: {
        background: "#090b13",
        backgroundMuted: "#111622",
        surface: "#101726",
        surfaceStrong: "#131d30",
        text: "#eaf7ff",
        textMuted: "#95b2c4",
        accent: "#00d5ff",
        accentStrong: "#ff3cac",
        accentSoft: "#0c2537",
        border: "#22324b",
        borderStrong: "#35557d",
        focus: "#8aff64",
      },
      gradients: {
        hero: "linear-gradient(135deg, rgba(0, 213, 255, 0.16), rgba(255, 60, 172, 0.16))",
      },
      shadow: {
        panel: "0 24px 50px rgba(0, 0, 0, 0.42)",
        hover: "0 30px 72px rgba(0, 0, 0, 0.58)",
      },
      radius: baseRadii,
      fonts: {
        body: '"Space Grotesk", "Noto Sans SC", sans-serif',
        display: '"JetBrains Mono", "Noto Sans SC", monospace',
        mono: '"JetBrains Mono", monospace',
      },
    },
  },
  fluent: {
    light: {
      colors: {
        background: "#f4f7fb",
        backgroundMuted: "#e8eef7",
        surface: "#ffffff",
        surfaceStrong: "#f8fbff",
        text: "#1f2a37",
        textMuted: "#566474",
        accent: "#0b6fd3",
        accentStrong: "#0a4fa0",
        accentSoft: "#dfeeff",
        border: "#d3dce8",
        borderStrong: "#a9b9cc",
        focus: "#0078d4",
      },
      gradients: {
        hero: "linear-gradient(135deg, rgba(11, 111, 211, 0.12), rgba(255, 255, 255, 0.86))",
      },
      shadow: baseShadows,
      radius: baseRadii,
      fonts: {
        body: '"Segoe UI", "Noto Sans SC", sans-serif',
        display: '"Manrope", "Noto Sans SC", sans-serif',
        mono: '"IBM Plex Mono", monospace',
      },
    },
    dark: {
      colors: {
        background: "#0f141c",
        backgroundMuted: "#161d28",
        surface: "#161d28",
        surfaceStrong: "#1c2634",
        text: "#f5f8fb",
        textMuted: "#a8b5c4",
        accent: "#74b6ff",
        accentStrong: "#b7d9ff",
        accentSoft: "#1d3652",
        border: "#2a3645",
        borderStrong: "#45576d",
        focus: "#7cc6ff",
      },
      gradients: {
        hero: "linear-gradient(135deg, rgba(116, 182, 255, 0.18), rgba(22, 29, 40, 0.92))",
      },
      shadow: {
        panel: "0 24px 50px rgba(0, 0, 0, 0.38)",
        hover: "0 28px 72px rgba(0, 0, 0, 0.54)",
      },
      radius: baseRadii,
      fonts: {
        body: '"Segoe UI", "Noto Sans SC", sans-serif',
        display: '"Manrope", "Noto Sans SC", sans-serif',
        mono: '"IBM Plex Mono", monospace',
      },
    },
  },
  material: {
    light: {
      colors: {
        background: "#f5f7fb",
        backgroundMuted: "#edf1f8",
        surface: "#ffffff",
        surfaceStrong: "#f8faff",
        text: "#142133",
        textMuted: "#5a6676",
        accent: "#2463eb",
        accentStrong: "#133ea7",
        accentSoft: "#dce6ff",
        border: "#d6ddeb",
        borderStrong: "#aab7d1",
        focus: "#2463eb",
      },
      gradients: {
        hero: "linear-gradient(135deg, rgba(36, 99, 235, 0.16), rgba(255, 255, 255, 0.88))",
      },
      shadow: baseShadows,
      radius: baseRadii,
      fonts: {
        body: '"Inter", "Noto Sans SC", sans-serif',
        display: '"Inter", "Noto Sans SC", sans-serif',
        mono: '"IBM Plex Mono", monospace',
      },
    },
    dark: {
      colors: {
        background: "#0b1220",
        backgroundMuted: "#121a2b",
        surface: "#121a2b",
        surfaceStrong: "#182338",
        text: "#f4f8ff",
        textMuted: "#a8b5c7",
        accent: "#7aa2ff",
        accentStrong: "#bfd1ff",
        accentSoft: "#1f3260",
        border: "#26344c",
        borderStrong: "#3f5271",
        focus: "#90b3ff",
      },
      gradients: {
        hero: "linear-gradient(135deg, rgba(122, 162, 255, 0.18), rgba(18, 26, 43, 0.94))",
      },
      shadow: {
        panel: "0 24px 50px rgba(0, 0, 0, 0.38)",
        hover: "0 28px 70px rgba(0, 0, 0, 0.52)",
      },
      radius: baseRadii,
      fonts: {
        body: '"Inter", "Noto Sans SC", sans-serif',
        display: '"Inter", "Noto Sans SC", sans-serif',
        mono: '"IBM Plex Mono", monospace',
      },
    },
  },
};

export function getThemeTokens(preference: ThemePreference) {
  return themeTokens[preference.themeId][preference.mode];
}

export function getThemeCssVariables(preference: ThemePreference): ThemeCssVariables {
  const tokens = getThemeTokens(preference);

  return {
    "--color-bg": tokens.colors.background,
    "--color-bg-muted": tokens.colors.backgroundMuted,
    "--color-surface": tokens.colors.surface,
    "--color-surface-strong": tokens.colors.surfaceStrong,
    "--color-text": tokens.colors.text,
    "--color-text-muted": tokens.colors.textMuted,
    "--color-accent": tokens.colors.accent,
    "--color-accent-strong": tokens.colors.accentStrong,
    "--color-accent-soft": tokens.colors.accentSoft,
    "--color-border": tokens.colors.border,
    "--color-border-strong": tokens.colors.borderStrong,
    "--color-focus": tokens.colors.focus,
    "--gradient-hero": tokens.gradients.hero,
    "--shadow-panel": tokens.shadow.panel,
    "--shadow-hover": tokens.shadow.hover,
    "--radius-small": tokens.radius.small,
    "--radius-medium": tokens.radius.medium,
    "--radius-large": tokens.radius.large,
    "--font-body": tokens.fonts.body,
    "--font-display": tokens.fonts.display,
    "--font-mono": tokens.fonts.mono,
  };
}
