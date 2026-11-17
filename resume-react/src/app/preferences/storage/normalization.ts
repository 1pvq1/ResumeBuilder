import type { AppMode, ColorMode, ThemeId } from "../../../content/types";
import type { PlatformIdentityPreferences } from "../../identity/types";
import type { AppLocale, AppPreferences, CyberpunkPreferences, HomePreferences, ResumeEditorPreferences } from "../types";
import type { TimelineAppearance, TimelineModuleId } from "../types";
import {
  DEFAULT_APP_PREFERENCES,
  DEFAULT_CYBERPUNK_PREFERENCES,
  DEFAULT_HOME_PREFERENCES,
  DEFAULT_PLATFORM_IDENTITY_PREFERENCES,
  DEFAULT_RESUME_EDITOR_PREFERENCES,
} from "./defaults";
import { clampDarkness } from "./behavior";

export function isOneOf<T extends string>(value: unknown, options: readonly T[]): value is T {
  return typeof value === "string" && (options as readonly string[]).includes(value);
}

export function normalizeThemeId(themeId: unknown): ThemeId {
  if (themeId === "minimal" || themeId === "cyberpunk" || themeId === "fluent" || themeId === "material") {
    return themeId;
  }

  return DEFAULT_APP_PREFERENCES.themeId;
}

export function normalizeAppLocale(locale: unknown): AppLocale {
  return isOneOf(locale, ["en", "zh", "fr", "ru"] as const) ? locale : DEFAULT_APP_PREFERENCES.locale;
}

export function normalizeColorMode(mode: unknown): ColorMode {
  return mode === "dark" ? "dark" : "light";
}

export function normalizeAppMode(mode: unknown): AppMode {
  return mode === "edit" ? "edit" : "view";
}

export function normalizeUtilityButtonDisplay(value: unknown) {
  return value === "labels" ? value : DEFAULT_APP_PREFERENCES.utilityButtonDisplay;
}

export function normalizePlatformIdentityPreferences(value: unknown): PlatformIdentityPreferences {
  if (!value || typeof value !== "object") {
    return DEFAULT_PLATFORM_IDENTITY_PREFERENCES;
  }

  const input = value as Partial<PlatformIdentityPreferences>;

  return {
    mode: input.mode === "resume-candidate" || input.mode === "custom" ? input.mode : "placeholder",
    placeholderFamilyId:
      input.placeholderFamilyId === "masked" || input.placeholderFamilyId === "technical"
        ? input.placeholderFamilyId
        : "localized",
    selectedResumeNameCandidateId: normalizeString(input.selectedResumeNameCandidateId),
    customDisplayName: normalizeString(input.customDisplayName),
    nickname: normalizeString(input.nickname),
  };
}

export function normalizeAppearanceDensity(value: unknown): AppPreferences["appearanceDensity"] {
  return isOneOf(value, ["compact", "balanced", "spacious", "presentation"] as const)
    ? value
    : DEFAULT_APP_PREFERENCES.appearanceDensity;
}

export function normalizeSurfaceStyle(value: unknown): AppPreferences["surfaceStyle"] {
  return isOneOf(value, ["clean", "layered", "glass", "editorial"] as const)
    ? value
    : DEFAULT_APP_PREFERENCES.surfaceStyle;
}

export function normalizeCornerStyle(value: unknown): AppPreferences["cornerStyle"] {
  return isOneOf(value, ["sharp", "soft", "rounded", "geometric"] as const)
    ? value
    : DEFAULT_APP_PREFERENCES.cornerStyle;
}

export function normalizeElevationStyle(value: unknown): AppPreferences["elevationStyle"] {
  return isOneOf(value, ["flat", "raised", "floating", "ambient"] as const)
    ? value
    : DEFAULT_APP_PREFERENCES.elevationStyle;
}

export function normalizeInteractionStyle(value: unknown): AppPreferences["interactionStyle"] {
  return isOneOf(value, ["quiet", "responsive", "expressive"] as const)
    ? value
    : DEFAULT_APP_PREFERENCES.interactionStyle;
}

export function normalizeMotionProfile(value: unknown): AppPreferences["motionProfile"] {
  return isOneOf(value, ["none", "subtle", "smooth", "expressive"] as const)
    ? value
    : DEFAULT_APP_PREFERENCES.motionProfile;
}

export function normalizeTransitionStyle(value: unknown): AppPreferences["transitionStyle"] {
  return isOneOf(value, ["fade", "slide", "scale", "reveal"] as const)
    ? value
    : DEFAULT_APP_PREFERENCES.transitionStyle;
}

export function normalizeFeedbackMotion(value: unknown): AppPreferences["feedbackMotion"] {
  return isOneOf(value, ["none", "pulse", "slide", "emphasis"] as const)
    ? value
    : DEFAULT_APP_PREFERENCES.feedbackMotion;
}

export function normalizeFeaturedNavPairStyle(value: unknown): AppPreferences["featuredNavPairStyle"] {
  return isOneOf(value, ["bridge", "capsule", "split-frame"] as const)
    ? value
    : DEFAULT_APP_PREFERENCES.featuredNavPairStyle;
}

export function normalizeScreenLayoutMode(value: unknown): AppPreferences["screenLayoutMode"] {
  return isOneOf(value, ["auto", "portrait", "landscape"] as const)
    ? value
    : DEFAULT_APP_PREFERENCES.screenLayoutMode;
}

export function normalizeBlogContentManifestPath(value: unknown) {
  return typeof value === "string" ? value.trim() : DEFAULT_APP_PREFERENCES.blogContentManifestPath;
}

export function normalizeContentManifestPath(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

export function normalizeResumeEditorPreferences(value: unknown): ResumeEditorPreferences {
  const candidate = value && typeof value === "object" ? (value as Partial<ResumeEditorPreferences>) : {};

  return {
    splitPaneRatio: normalizeResumeEditorSplitPaneRatio(candidate.splitPaneRatio),
    previewLayout: candidate.previewLayout === "a4" ? "a4" : "default",
    previewZoom: isOneOf(candidate.previewZoom, ["fit-width", "fit-page", "50", "75", "100", "125"] as const) ? candidate.previewZoom : "fit-width",
    entryLayout: normalizeResumeEditorEntryLayout(candidate.entryLayout),
    expandedRailGroupIds: normalizeResumeEditorRailGroupIds(candidate.expandedRailGroupIds),
  };
}

export function normalizeResumeEditorSplitPaneRatio(value: unknown) {
  if (typeof value !== "number" || Number.isNaN(value)) {
    return DEFAULT_RESUME_EDITOR_PREFERENCES.splitPaneRatio;
  }

  return Math.min(68, Math.max(42, Math.round(value)));
}

export function normalizeResumeEditorEntryLayout(value: unknown): ResumeEditorPreferences["entryLayout"] {
  return value === "stacked" ? value : DEFAULT_RESUME_EDITOR_PREFERENCES.entryLayout;
}

export function normalizeResumeEditorRailGroupIds(value: unknown): ResumeEditorPreferences["expandedRailGroupIds"] {
  if (!Array.isArray(value)) {
    return DEFAULT_RESUME_EDITOR_PREFERENCES.expandedRailGroupIds;
  }

  const supported = new Set<ResumeEditorPreferences["expandedRailGroupIds"][number]>([
    "data-sections",
    "data-tools",
    "look-appearance",
    "look-overrides",
  ]);

  return [...new Set(value.filter((item): item is ResumeEditorPreferences["expandedRailGroupIds"][number] =>
    typeof item === "string" && supported.has(item as ResumeEditorPreferences["expandedRailGroupIds"][number]),
  ))];
}

export function normalizeHomePreferences(preferences: unknown): HomePreferences {
  const candidate = preferences && typeof preferences === "object" ? (preferences as Partial<HomePreferences>) : {};
  const content = candidate.content && typeof candidate.content === "object"
    ? candidate.content as Partial<HomePreferences["content"]>
    : {};

  return {
    layoutPresetId: isOneOf(candidate.layoutPresetId, ["showcase", "editorial", "dashboard", "compact"] as const)
      ? candidate.layoutPresetId
      : DEFAULT_HOME_PREFERENCES.layoutPresetId,
    heroPresetId: isOneOf(candidate.heroPresetId, ["profile-led", "statement-led", "visual-led"] as const)
      ? candidate.heroPresetId
      : DEFAULT_HOME_PREFERENCES.heroPresetId,
    visualPresetId: isOneOf(candidate.visualPresetId, ["profile-matrix", "competency-radar", "capability-map", "impact-grid"] as const)
      ? candidate.visualPresetId
      : DEFAULT_HOME_PREFERENCES.visualPresetId,
    projectDisplayId: isOneOf(candidate.projectDisplayId, ["feature-cards", "dense-list", "spotlight"] as const)
      ? candidate.projectDisplayId
      : DEFAULT_HOME_PREFERENCES.projectDisplayId,
    writingDisplayId: isOneOf(candidate.writingDisplayId, ["compact", "stacked", "hidden"] as const)
      ? candidate.writingDisplayId
      : DEFAULT_HOME_PREFERENCES.writingDisplayId,
    content: {
      tagline: normalizeHomeContentText(content.tagline),
      introduction: normalizeHomeContentText(content.introduction),
      contactLead: normalizeHomeContentText(content.contactLead),
    },
  };
}

export function normalizeHomeContentText(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

export function normalizeString(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

export function normalizeCyberpunkPreferences(preferences: unknown): CyberpunkPreferences {
  const candidate = preferences && typeof preferences === "object" ? (preferences as Partial<CyberpunkPreferences>) : {};

  return {
    accentSchemeId:
      isOneOf(candidate.accentSchemeId, ["cyan-magenta", "violet-cyan", "signal-yellow", "ice-red", "green-amber", "mono-blue"] as const)
        ? candidate.accentSchemeId
        : DEFAULT_CYBERPUNK_PREFERENCES.accentSchemeId,
    navigationPresetId:
      isOneOf(candidate.navigationPresetId, ["baseline", "segmented", "rail", "command-bar", "glass-tabs"] as const)
        ? candidate.navigationPresetId
        : DEFAULT_CYBERPUNK_PREFERENCES.navigationPresetId,
    buttonPresetId:
      isOneOf(candidate.buttonPresetId, ["baseline", "pulse", "signal", "outline-scan", "filled-terminal"] as const)
        ? candidate.buttonPresetId
        : DEFAULT_CYBERPUNK_PREFERENCES.buttonPresetId,
    fieldPresetId:
      isOneOf(candidate.fieldPresetId, ["frame", "scanner", "socket", "terminal", "underline"] as const)
        ? candidate.fieldPresetId
        : DEFAULT_CYBERPUNK_PREFERENCES.fieldPresetId,
    togglePresetId:
      isOneOf(candidate.togglePresetId, ["ring", "halo", "signal"] as const)
        ? candidate.togglePresetId
        : DEFAULT_CYBERPUNK_PREFERENCES.togglePresetId,
    sliderPresetId:
      isOneOf(candidate.sliderPresetId, ["line", "segmented", "bracket"] as const)
        ? candidate.sliderPresetId
        : DEFAULT_CYBERPUNK_PREFERENCES.sliderPresetId,
    avatarPresetId:
      isOneOf(candidate.avatarPresetId, ["ring", "hex", "clipped"] as const)
        ? candidate.avatarPresetId
        : DEFAULT_CYBERPUNK_PREFERENCES.avatarPresetId,
    tagPresetId:
      isOneOf(candidate.tagPresetId, ["pill", "angular", "alert"] as const)
        ? candidate.tagPresetId
        : DEFAULT_CYBERPUNK_PREFERENCES.tagPresetId,
    progressPresetId:
      isOneOf(candidate.progressPresetId, ["linear", "segmented", "radial"] as const)
        ? candidate.progressPresetId
        : DEFAULT_CYBERPUNK_PREFERENCES.progressPresetId,
    cardPresetId:
      isOneOf(candidate.cardPresetId, ["glass", "info", "profile", "dense-panel", "hologram"] as const)
        ? candidate.cardPresetId
        : DEFAULT_CYBERPUNK_PREFERENCES.cardPresetId,
    timelinePresetId:
      isOneOf(candidate.timelinePresetId, ["node-link", "checkpoint", "arrow-strip", "signal-rail", "milestone-cards", "terminal-log", "process-map"] as const)
        ? candidate.timelinePresetId
        : DEFAULT_CYBERPUNK_PREFERENCES.timelinePresetId,
    timelineLayoutId:
      isOneOf(candidate.timelineLayoutId, ["rail", "alternating", "stacked", "compact-thread"] as const)
        ? candidate.timelineLayoutId
        : DEFAULT_CYBERPUNK_PREFERENCES.timelineLayoutId,
    timelineDensityId:
      isOneOf(candidate.timelineDensityId, ["compact", "comfortable", "spacious"] as const)
        ? candidate.timelineDensityId
        : DEFAULT_CYBERPUNK_PREFERENCES.timelineDensityId,
    timelineMarkerId:
      isOneOf(candidate.timelineMarkerId, ["node", "hex", "diamond", "ring", "bracket", "index"] as const)
        ? candidate.timelineMarkerId
        : DEFAULT_CYBERPUNK_PREFERENCES.timelineMarkerId,
    timelineConnectorId:
      isOneOf(candidate.timelineConnectorId, ["solid", "segmented", "beam", "dotted", "gradient", "circuit"] as const)
        ? candidate.timelineConnectorId
        : DEFAULT_CYBERPUNK_PREFERENCES.timelineConnectorId,
    timelineMotionId:
      isOneOf(candidate.timelineMotionId, ["still", "signal-sweep", "node-pulse", "panel-reveal", "scan-cascade", "data-flow"] as const)
        ? candidate.timelineMotionId
        : DEFAULT_CYBERPUNK_PREFERENCES.timelineMotionId,
    timelineDetailsMode:
      isOneOf(candidate.timelineDetailsMode, ["expanded", "collapsible"] as const)
        ? candidate.timelineDetailsMode
        : DEFAULT_CYBERPUNK_PREFERENCES.timelineDetailsMode,
    timelineOverrides: normalizeTimelineOverrides(candidate.timelineOverrides),
    feedbackPresetId:
      isOneOf(candidate.feedbackPresetId, ["banner", "toast", "alert"] as const)
        ? candidate.feedbackPresetId
        : DEFAULT_CYBERPUNK_PREFERENCES.feedbackPresetId,
  };
}

export function normalizeTimelineOverrides(value: unknown): CyberpunkPreferences["timelineOverrides"] {
  if (!value || typeof value !== "object") return {};
  const candidate = value as Partial<Record<TimelineModuleId, unknown>>;
  const overrides: CyberpunkPreferences["timelineOverrides"] = {};
  (["resume", "blog"] as const).forEach((moduleId) => {
    const normalized = normalizeTimelineAppearanceOverride(candidate[moduleId]);
    if (Object.keys(normalized).length > 0) overrides[moduleId] = normalized;
  });
  return overrides;
}

export function normalizeTimelineAppearanceOverride(value: unknown): Partial<TimelineAppearance> {
  if (!value || typeof value !== "object") return {};
  const candidate = value as Partial<TimelineAppearance>;
  const appearance: Partial<TimelineAppearance> = {};
  if (isOneOf(candidate.presetId, ["node-link", "checkpoint", "arrow-strip", "signal-rail", "milestone-cards", "terminal-log", "process-map"] as const)) appearance.presetId = candidate.presetId;
  if (isOneOf(candidate.layoutId, ["rail", "alternating", "stacked", "compact-thread"] as const)) appearance.layoutId = candidate.layoutId;
  if (isOneOf(candidate.densityId, ["compact", "comfortable", "spacious"] as const)) appearance.densityId = candidate.densityId;
  if (isOneOf(candidate.markerId, ["node", "hex", "diamond", "ring", "bracket", "index"] as const)) appearance.markerId = candidate.markerId;
  if (isOneOf(candidate.connectorId, ["solid", "segmented", "beam", "dotted", "gradient", "circuit"] as const)) appearance.connectorId = candidate.connectorId;
  if (isOneOf(candidate.motionId, ["still", "signal-sweep", "node-pulse", "panel-reveal", "scan-cascade", "data-flow"] as const)) appearance.motionId = candidate.motionId;
  if (isOneOf(candidate.detailsMode, ["expanded", "collapsible"] as const)) appearance.detailsMode = candidate.detailsMode;
  return appearance;
}

export function clampStoredDarkness(value: unknown) {
  return clampDarkness(typeof value === "number" ? value : DEFAULT_APP_PREFERENCES.darkness);
}
