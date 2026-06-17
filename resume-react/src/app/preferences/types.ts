import type { AppMode, ColorMode, ThemeId } from "../../content/types";

export type SettingsSectionId = "mode" | "appearance" | "motion";
export type CyberpunkAccentSchemeId = "cyan-magenta" | "violet-cyan" | "signal-yellow";
export type CyberpunkNavigationPresetId = "baseline" | "segmented" | "rail";
export type CyberpunkButtonPresetId = "baseline" | "pulse" | "signal";
export type CyberpunkFieldPresetId = "frame" | "scanner" | "socket";
export type CyberpunkTogglePresetId = "ring" | "halo" | "signal";
export type CyberpunkSliderPresetId = "line" | "segmented" | "bracket";
export type CyberpunkAvatarPresetId = "ring" | "hex" | "clipped";
export type CyberpunkTagPresetId = "pill" | "angular" | "alert";
export type CyberpunkProgressPresetId = "linear" | "segmented" | "radial";
export type CyberpunkCardPresetId = "glass" | "info" | "profile";
export type CyberpunkTimelinePresetId = "node-link" | "checkpoint" | "arrow-strip";
export type CyberpunkFeedbackPresetId = "banner" | "toast" | "alert";

export interface CyberpunkPreferences {
  accentSchemeId: CyberpunkAccentSchemeId;
  navigationPresetId: CyberpunkNavigationPresetId;
  buttonPresetId: CyberpunkButtonPresetId;
  fieldPresetId: CyberpunkFieldPresetId;
  togglePresetId: CyberpunkTogglePresetId;
  sliderPresetId: CyberpunkSliderPresetId;
  avatarPresetId: CyberpunkAvatarPresetId;
  tagPresetId: CyberpunkTagPresetId;
  progressPresetId: CyberpunkProgressPresetId;
  cardPresetId: CyberpunkCardPresetId;
  timelinePresetId: CyberpunkTimelinePresetId;
  feedbackPresetId: CyberpunkFeedbackPresetId;
}

export interface AppPreferences {
  themeId: ThemeId;
  mode: ColorMode;
  darkness: number;
  appMode: AppMode;
  cyberpunk: CyberpunkPreferences;
}

export interface SettingsSectionDefinition {
  id: SettingsSectionId;
  title: string;
  summary: string;
}

export interface PreferenceOption<T extends string> {
  id: T;
  label: string;
}
