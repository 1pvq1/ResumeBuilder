import type { CSSProperties } from "react";
import { getThemeBrightness } from "./storage";
import type { AppPreferences, CyberpunkPreferences } from "./types";

type ThemeScopeDataKey =
  | "data-theme"
  | "data-mode"
  | "data-app-mode"
  | "data-cp-accent"
  | "data-cp-navigation"
  | "data-cp-button"
  | "data-cp-field"
  | "data-cp-toggle"
  | "data-cp-slider"
  | "data-cp-avatar"
  | "data-cp-tag"
  | "data-cp-progress"
  | "data-cp-card"
  | "data-cp-timeline"
  | "data-cp-feedback";

export type ThemeScopeProps = { style: CSSProperties } & Record<ThemeScopeDataKey, string>;

export function getCyberpunkScopeAttributes(
  preferences: CyberpunkPreferences,
): Record<Exclude<ThemeScopeDataKey, "data-theme" | "data-mode" | "data-app-mode">, string> {
  return {
    "data-cp-accent": preferences.accentSchemeId,
    "data-cp-navigation": preferences.navigationPresetId,
    "data-cp-button": preferences.buttonPresetId,
    "data-cp-field": preferences.fieldPresetId,
    "data-cp-toggle": preferences.togglePresetId,
    "data-cp-slider": preferences.sliderPresetId,
    "data-cp-avatar": preferences.avatarPresetId,
    "data-cp-tag": preferences.tagPresetId,
    "data-cp-progress": preferences.progressPresetId,
    "data-cp-card": preferences.cardPresetId,
    "data-cp-timeline": preferences.timelinePresetId,
    "data-cp-feedback": preferences.feedbackPresetId,
  };
}

export function getThemeScopeProps(preferences: AppPreferences): ThemeScopeProps {
  return {
    "data-theme": preferences.themeId,
    "data-mode": preferences.mode,
    "data-app-mode": preferences.appMode,
    ...getCyberpunkScopeAttributes(preferences.cyberpunk),
    style: {
      "--theme-darkness": String(preferences.darkness),
      "--theme-brightness": getThemeBrightness(preferences.mode, preferences.darkness),
    } as CSSProperties,
  };
}
