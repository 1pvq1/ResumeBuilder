import type { AppMode, ColorMode, ThemeId } from "../../content/types";
import type { PlatformIdentityPreferences } from "../identity/types";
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

export type SettingsSectionId = "mode" | "appearance" | "home" | "content" | "motion";
export type AppLocale = "en" | "zh" | "fr" | "ru";
export type UtilityButtonDisplay = "icons" | "labels";
export type AppearanceDensityId = "compact" | "balanced" | "spacious" | "presentation";
export type SurfaceStyleId = "clean" | "layered" | "glass" | "editorial";
export type CornerStyleId = "sharp" | "soft" | "rounded" | "geometric";
export type ElevationStyleId = "flat" | "raised" | "floating" | "ambient";
export type InteractionStyleId = "quiet" | "responsive" | "expressive";
export type MotionProfileId = "none" | "subtle" | "smooth" | "expressive";
export type TransitionStyleId = "fade" | "slide" | "scale" | "reveal";
export type FeedbackMotionId = "none" | "pulse" | "slide" | "emphasis";
export type FeaturedNavPairStyleId = "bridge" | "capsule" | "split-frame";
export type ScreenLayoutModeId = "auto" | "portrait" | "landscape";
export type HomeLayoutPresetId = "showcase" | "editorial" | "dashboard" | "compact";
export type HomeHeroPresetId = "profile-led" | "statement-led" | "visual-led";
export type HomeVisualPresetId = "profile-matrix" | "competency-radar" | "capability-map" | "impact-grid";
export type HomeProjectDisplayId = "feature-cards" | "dense-list" | "spotlight";
export type HomeWritingDisplayId = "compact" | "stacked" | "hidden";
export type CyberpunkAccentSchemeId = "cyan-magenta" | "violet-cyan" | "signal-yellow" | "ice-red" | "green-amber" | "mono-blue";
export type CyberpunkNavigationPresetId = "baseline" | "segmented" | "rail" | "command-bar" | "glass-tabs";
export type CyberpunkButtonPresetId = "baseline" | "pulse" | "signal" | "outline-scan" | "filled-terminal";
export type CyberpunkFieldPresetId = "frame" | "scanner" | "socket" | "terminal" | "underline";
export type CyberpunkTogglePresetId = "ring" | "halo" | "signal";
export type CyberpunkSliderPresetId = "line" | "segmented" | "bracket";
export type CyberpunkAvatarPresetId = "ring" | "hex" | "clipped";
export type CyberpunkTagPresetId = "pill" | "angular" | "alert";
export type CyberpunkProgressPresetId = "linear" | "segmented" | "radial";
export type CyberpunkCardPresetId = "glass" | "info" | "profile" | "dense-panel" | "hologram";
export type CyberpunkTimelinePresetId = TimelinePresetId;
export type CyberpunkTimelineLayoutId = TimelineLayoutId;
export type CyberpunkTimelineDensityId = TimelineDensityId;
export type CyberpunkTimelineMarkerId = TimelineMarkerId;
export type CyberpunkTimelineConnectorId = TimelineConnectorId;
export type CyberpunkTimelineMotionId = TimelineMotionId;
export type CyberpunkTimelineDetailsMode = TimelineDetailsMode;
export type { TimelineAppearance, TimelineModuleId };
export type CyberpunkFeedbackPresetId = "banner" | "toast" | "alert";
export type ResumeEditorEntryLayout = "adaptive" | "stacked";
export type ResumePreviewLayout = "default" | "a4";
export type ResumePreviewZoom = "fit-width" | "fit-page" | "50" | "75" | "100" | "125";
export type ResumeEditorRailGroupId = "data-sections" | "data-tools" | "look-appearance" | "look-overrides";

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

export interface HomeContentPreferences {
  tagline: string;
  introduction: string;
  contactLead: string;
}

export interface HomePreferences {
  layoutPresetId: HomeLayoutPresetId;
  heroPresetId: HomeHeroPresetId;
  visualPresetId: HomeVisualPresetId;
  projectDisplayId: HomeProjectDisplayId;
  writingDisplayId: HomeWritingDisplayId;
  content: HomeContentPreferences;
}

export interface ResumeEditorPreferences {
  previewLayout: ResumePreviewLayout;
  previewZoom: ResumePreviewZoom;
  splitPaneRatio: number;
  entryLayout: ResumeEditorEntryLayout;
  expandedRailGroupIds: ResumeEditorRailGroupId[];
}

export interface AppPreferences {
  locale: AppLocale;
  themeId: ThemeId;
  mode: ColorMode;
  darkness: number;
  appMode: AppMode;
  identity: PlatformIdentityPreferences;
  utilityButtonDisplay: UtilityButtonDisplay;
  appearanceDensity: AppearanceDensityId;
  surfaceStyle: SurfaceStyleId;
  cornerStyle: CornerStyleId;
  elevationStyle: ElevationStyleId;
  interactionStyle: InteractionStyleId;
  motionProfile: MotionProfileId;
  transitionStyle: TransitionStyleId;
  feedbackMotion: FeedbackMotionId;
  featuredNavPairStyle: FeaturedNavPairStyleId;
  screenLayoutMode: ScreenLayoutModeId;
  home: HomePreferences;
  blogContentManifestPath: string;
  portfolioContentManifestPath: string;
  showcaseContentManifestPath: string;
  resumeEditor: ResumeEditorPreferences;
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
