import type { ThemePreference } from "./types";

export interface ThemeStorage {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
}

export const THEME_STORAGE_KEYS = {
  themeId: "platform-theme",
  mode: "platform-color-mode",
} as const;

export const DEFAULT_THEME_PREFERENCE: ThemePreference = {
  themeId: "minimal",
  mode: "dark",
};

export function getBrowserThemeStorage(): ThemeStorage | undefined {
  if (typeof window === "undefined") {
    return undefined;
  }

  return window.localStorage;
}

export function readThemePreference(storage?: ThemeStorage): ThemePreference {
  if (!storage) {
    return DEFAULT_THEME_PREFERENCE;
  }

  const storedThemeId = storage.getItem(THEME_STORAGE_KEYS.themeId);
  const storedMode = storage.getItem(THEME_STORAGE_KEYS.mode);

  const themeId = storedThemeId === "minimal" || storedThemeId === "cyberpunk" || storedThemeId === "fluent" || storedThemeId === "material"
    ? storedThemeId
    : DEFAULT_THEME_PREFERENCE.themeId;

  const mode = storedMode === "light" || storedMode === "dark"
    ? storedMode
    : DEFAULT_THEME_PREFERENCE.mode;

  return { themeId, mode };
}

export function writeThemePreference(preference: ThemePreference, storage?: ThemeStorage) {
  if (!storage) {
    return;
  }

  storage.setItem(THEME_STORAGE_KEYS.themeId, preference.themeId);
  storage.setItem(THEME_STORAGE_KEYS.mode, preference.mode);
}
