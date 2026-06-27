import type { AppMode, ColorMode, ThemeId } from "../../content/types";
import type {
  TimelineAppearance,
  TimelineConnectorId,
  TimelineDensityId,
  TimelineDetailsMode,
  TimelineLayoutId,
  TimelineMarkerId,
  TimelineModuleId,
  TimelineMotionId,
  TimelinePresetId,
} from "../../shared/ui/timeline.types";

export type SettingsSectionId = "mode" | "appearance" | "content" | "motion";
export type UtilityButtonDisplay = "icons" | "labels";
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
export type CyberpunkTimelinePresetId = TimelinePresetId;
export type CyberpunkTimelineLayoutId = TimelineLayoutId;
export type CyberpunkTimelineDensityId = TimelineDensityId;
export type CyberpunkTimelineMarkerId = TimelineMarkerId;
export type CyberpunkTimelineConnectorId = TimelineConnectorId;
export type CyberpunkTimelineMotionId = TimelineMotionId;
export type CyberpunkTimelineDetailsMode = TimelineDetailsMode;
export type { TimelineAppearance, TimelineModuleId };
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
  timelineLayoutId: CyberpunkTimelineLayoutId;
  timelineDensityId: CyberpunkTimelineDensityId;
  timelineMarkerId: CyberpunkTimelineMarkerId;
  timelineConnectorId: CyberpunkTimelineConnectorId;
  timelineMotionId: CyberpunkTimelineMotionId;
  timelineDetailsMode: CyberpunkTimelineDetailsMode;
  timelineOverrides: Partial<Record<TimelineModuleId, Partial<TimelineAppearance>>>;
  feedbackPresetId: CyberpunkFeedbackPresetId;
}

export interface AppPreferences {
  themeId: ThemeId;
  mode: ColorMode;
  darkness: number;
  appMode: AppMode;
  utilityButtonDisplay: UtilityButtonDisplay;
  blogContentManifestPath: string;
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
