import type { ThemePreference } from "./types";
import type { ColorMode } from "../../content/types";

export interface ThemeStorage {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
}

export const THEME_STORAGE_KEYS = {
  themeId: "platform-theme",
  mode: "platform-color-mode",
  darkness: "platform-theme-darkness",
} as const;

export const DEFAULT_THEME_PREFERENCE: ThemePreference = {
  themeId: "minimal",
  mode: "light",
  darkness: 0,
};

export function clampDarkness(value: number) {
  return Math.min(100, Math.max(0, Math.round(value)));
}

export function getModeForDarkness(darkness: number): ColorMode {
  return clampDarkness(darkness) >= 55 ? "dark" : "light";
}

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
  const storedDarkness = storage.getItem(THEME_STORAGE_KEYS.darkness);

  const themeId = storedThemeId === "minimal" || storedThemeId === "cyberpunk" || storedThemeId === "fluent" || storedThemeId === "material"
    ? storedThemeId
    : DEFAULT_THEME_PREFERENCE.themeId;

  const parsedDarkness = storedDarkness === null ? Number.NaN : Number.parseInt(storedDarkness, 10);
  const fallbackDarkness = storedMode === "dark" ? 72 : DEFAULT_THEME_PREFERENCE.darkness;
  const darkness = Number.isFinite(parsedDarkness)
    ? clampDarkness(parsedDarkness)
    : fallbackDarkness;
  const mode = storedMode === "light" || storedMode === "dark"
    ? storedMode
    : getModeForDarkness(darkness);

  return { themeId, mode, darkness };
}

export function writeThemePreference(preference: ThemePreference, storage?: ThemeStorage) {
  if (!storage) {
    return;
  }

  storage.setItem(THEME_STORAGE_KEYS.themeId, preference.themeId);
  storage.setItem(THEME_STORAGE_KEYS.mode, preference.mode);
  storage.setItem(THEME_STORAGE_KEYS.darkness, String(clampDarkness(preference.darkness)));
}
