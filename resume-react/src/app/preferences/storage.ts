import type { AppMode, ColorMode, ThemeId } from "../../content/types";
import type { PlatformIdentityPreferences } from "../identity/types";
import type { AppPreferences, CyberpunkPreferences, HomePreferences, ResumeEditorPreferences } from "./types";
import type { TimelineAppearance, TimelineModuleId } from "./types";

export interface PreferencesStorage {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem?: (key: string) => void;
}

export const APP_PREFERENCES_STORAGE_KEY = "platform-preferences:v2";
export const LEGACY_APP_PREFERENCES_STORAGE_KEY = "platform-preferences:v1";

export const LEGACY_THEME_STORAGE_KEYS = {
  themeId: "platform-theme",
  mode: "platform-color-mode",
  darkness: "platform-theme-darkness",
} as const;

export const DEFAULT_CYBERPUNK_PREFERENCES: CyberpunkPreferences = {
  accentSchemeId: "cyan-magenta",
  navigationPresetId: "baseline",
  buttonPresetId: "baseline",
  fieldPresetId: "frame",
  togglePresetId: "ring",
  sliderPresetId: "line",
  avatarPresetId: "ring",
  tagPresetId: "pill",
  progressPresetId: "linear",
  cardPresetId: "glass",
  timelinePresetId: "node-link",
  timelineLayoutId: "rail",
  timelineDensityId: "comfortable",
  timelineMarkerId: "node",
  timelineConnectorId: "solid",
  timelineMotionId: "still",
  timelineDetailsMode: "expanded",
  timelineOverrides: {},
  feedbackPresetId: "banner",
};

export const DEFAULT_HOME_PREFERENCES: HomePreferences = {
  layoutPresetId: "showcase",
  heroPresetId: "profile-led",
  visualPresetId: "profile-matrix",
  projectDisplayId: "feature-cards",
  writingDisplayId: "compact",
  content: {
    tagline: "",
    introduction: "",
    contactLead: "",
  },
};

export const DEFAULT_RESUME_EDITOR_PREFERENCES: ResumeEditorPreferences = {
  splitPaneRatio: 56,
  splitScrollMode: "independent",
};

export const DEFAULT_PLATFORM_IDENTITY_PREFERENCES: PlatformIdentityPreferences = {
  mode: "placeholder",
  placeholderFamilyId: "localized",
  selectedResumeNameCandidateId: "",
  customDisplayName: "",
  nickname: "",
};

export const DEFAULT_APP_PREFERENCES: AppPreferences = {
  themeId: "minimal",
  mode: "light",
  darkness: 0,
  appMode: "view",
  identity: DEFAULT_PLATFORM_IDENTITY_PREFERENCES,
  utilityButtonDisplay: "icons",
  appearanceDensity: "balanced",
  surfaceStyle: "clean",
  cornerStyle: "soft",
  elevationStyle: "raised",
  interactionStyle: "responsive",
  motionProfile: "subtle",
  transitionStyle: "fade",
  feedbackMotion: "pulse",
  featuredNavPairStyle: "bridge",
  home: DEFAULT_HOME_PREFERENCES,
  blogContentManifestPath: "",
  portfolioContentManifestPath: "",
  showcaseContentManifestPath: "",
  resumeEditor: DEFAULT_RESUME_EDITOR_PREFERENCES,
  cyberpunk: DEFAULT_CYBERPUNK_PREFERENCES,
};

export function clampDarkness(value: number) {
  return Math.min(100, Math.max(0, Math.round(value)));
}

export function getModeForDarkness(darkness: number): ColorMode {
  return clampDarkness(darkness) >= 55 ? "dark" : "light";
}

export function getDarknessForModeSwitch(currentDarkness: number, mode: ColorMode) {
  const darkness = clampDarkness(currentDarkness);

  if (mode === "dark") {
    return darkness < 28 ? 72 : darkness;
  }

  return darkness > 72 ? 16 : darkness;
}

export function getThemeBrightness(mode: ColorMode, darkness: number) {
  const normalized = clampDarkness(darkness);

  return mode === "dark"
    ? `${Math.max(0.82, 1 - normalized * 0.0012)}`
    : `${Math.max(0.76, 1 - normalized * 0.0024)}`;
}

export function coerceAppMode(mode: AppMode, allowEditMode: boolean): AppMode {
  if (mode === "edit" && !allowEditMode) {
    return "view";
  }

  return mode;
}

export function getBrowserPreferencesStorage(): PreferencesStorage | undefined {
  if (typeof window === "undefined") {
    return undefined;
  }

  return window.localStorage;
}

export function readAppPreferences(
  storage?: PreferencesStorage,
  allowEditMode = false,
): AppPreferences {
  if (!storage) {
    return DEFAULT_APP_PREFERENCES;
  }

  const serialized = storage.getItem(APP_PREFERENCES_STORAGE_KEY);

  if (serialized) {
    const parsed = parseStoredPreferences(serialized, allowEditMode);

    if (parsed) {
      return parsed;
    }
  }

  const legacySerialized = storage.getItem(LEGACY_APP_PREFERENCES_STORAGE_KEY);

  if (legacySerialized) {
    const parsed = parseStoredPreferences(legacySerialized, allowEditMode);

    if (parsed) {
      return parsed;
    }
  }

  return readLegacyPreferences(storage, allowEditMode);
}

export function writeAppPreferences(preferences: AppPreferences, storage?: PreferencesStorage) {
  if (!storage) {
    return;
  }

  storage.setItem(
    APP_PREFERENCES_STORAGE_KEY,
    JSON.stringify({
      themeId: normalizeThemeId(preferences.themeId),
      mode: normalizeColorMode(preferences.mode),
      darkness: clampDarkness(preferences.darkness),
      appMode: preferences.appMode,
      identity: normalizePlatformIdentityPreferences(preferences.identity),
      utilityButtonDisplay: normalizeUtilityButtonDisplay(preferences.utilityButtonDisplay),
      appearanceDensity: normalizeAppearanceDensity(preferences.appearanceDensity),
      surfaceStyle: normalizeSurfaceStyle(preferences.surfaceStyle),
      cornerStyle: normalizeCornerStyle(preferences.cornerStyle),
      elevationStyle: normalizeElevationStyle(preferences.elevationStyle),
      interactionStyle: normalizeInteractionStyle(preferences.interactionStyle),
      motionProfile: normalizeMotionProfile(preferences.motionProfile),
      transitionStyle: normalizeTransitionStyle(preferences.transitionStyle),
      feedbackMotion: normalizeFeedbackMotion(preferences.feedbackMotion),
      featuredNavPairStyle: normalizeFeaturedNavPairStyle(preferences.featuredNavPairStyle),
      home: normalizeHomePreferences(preferences.home),
      blogContentManifestPath: normalizeBlogContentManifestPath(preferences.blogContentManifestPath),
      portfolioContentManifestPath: normalizeContentManifestPath(preferences.portfolioContentManifestPath),
      showcaseContentManifestPath: normalizeContentManifestPath(preferences.showcaseContentManifestPath),
      resumeEditor: normalizeResumeEditorPreferences(preferences.resumeEditor),
      cyberpunk: normalizeCyberpunkPreferences(preferences.cyberpunk),
    }),
  );

  storage.removeItem?.(LEGACY_APP_PREFERENCES_STORAGE_KEY);
  storage.removeItem?.(LEGACY_THEME_STORAGE_KEYS.themeId);
  storage.removeItem?.(LEGACY_THEME_STORAGE_KEYS.mode);
  storage.removeItem?.(LEGACY_THEME_STORAGE_KEYS.darkness);
}

function parseStoredPreferences(serialized: string, allowEditMode: boolean): AppPreferences | null {
  try {
    const parsed = JSON.parse(serialized) as Partial<AppPreferences> | null;

    if (!parsed || typeof parsed !== "object") {
      return null;
    }

    return {
      themeId: normalizeThemeId(parsed.themeId),
      mode: normalizeColorMode(parsed.mode),
      darkness: clampDarkness(typeof parsed.darkness === "number" ? parsed.darkness : DEFAULT_APP_PREFERENCES.darkness),
      appMode: coerceAppMode(normalizeAppMode(parsed.appMode), allowEditMode),
      identity: normalizePlatformIdentityPreferences(parsed.identity),
      utilityButtonDisplay: normalizeUtilityButtonDisplay(parsed.utilityButtonDisplay),
      appearanceDensity: normalizeAppearanceDensity(parsed.appearanceDensity),
      surfaceStyle: normalizeSurfaceStyle(parsed.surfaceStyle),
      cornerStyle: normalizeCornerStyle(parsed.cornerStyle),
      elevationStyle: normalizeElevationStyle(parsed.elevationStyle),
      interactionStyle: normalizeInteractionStyle(parsed.interactionStyle),
      motionProfile: normalizeMotionProfile(parsed.motionProfile),
      transitionStyle: normalizeTransitionStyle(parsed.transitionStyle),
      feedbackMotion: normalizeFeedbackMotion(parsed.feedbackMotion),
      featuredNavPairStyle: normalizeFeaturedNavPairStyle(parsed.featuredNavPairStyle),
      home: normalizeHomePreferences(parsed.home),
      blogContentManifestPath: normalizeBlogContentManifestPath(parsed.blogContentManifestPath),
      portfolioContentManifestPath: normalizeContentManifestPath(parsed.portfolioContentManifestPath),
      showcaseContentManifestPath: normalizeContentManifestPath(parsed.showcaseContentManifestPath),
      resumeEditor: normalizeResumeEditorPreferences(parsed.resumeEditor),
      cyberpunk: normalizeCyberpunkPreferences(parsed.cyberpunk),
    };
  } catch {
    return null;
  }
}

function readLegacyPreferences(storage: PreferencesStorage, allowEditMode: boolean): AppPreferences {
  const storedThemeId = storage.getItem(LEGACY_THEME_STORAGE_KEYS.themeId);
  const storedMode = storage.getItem(LEGACY_THEME_STORAGE_KEYS.mode);
  const storedDarkness = storage.getItem(LEGACY_THEME_STORAGE_KEYS.darkness);
  const parsedDarkness = storedDarkness === null ? Number.NaN : Number.parseInt(storedDarkness, 10);
  const fallbackDarkness = storedMode === "dark" ? 72 : DEFAULT_APP_PREFERENCES.darkness;
  const darkness = Number.isFinite(parsedDarkness) ? clampDarkness(parsedDarkness) : fallbackDarkness;

  return {
    themeId: normalizeThemeId(storedThemeId),
    mode: storedMode === "dark" || storedMode === "light" ? storedMode : getModeForDarkness(darkness),
    darkness,
    appMode: coerceAppMode(DEFAULT_APP_PREFERENCES.appMode, allowEditMode),
    identity: DEFAULT_APP_PREFERENCES.identity,
    utilityButtonDisplay: DEFAULT_APP_PREFERENCES.utilityButtonDisplay,
    appearanceDensity: DEFAULT_APP_PREFERENCES.appearanceDensity,
    surfaceStyle: DEFAULT_APP_PREFERENCES.surfaceStyle,
    cornerStyle: DEFAULT_APP_PREFERENCES.cornerStyle,
    elevationStyle: DEFAULT_APP_PREFERENCES.elevationStyle,
    interactionStyle: DEFAULT_APP_PREFERENCES.interactionStyle,
    motionProfile: DEFAULT_APP_PREFERENCES.motionProfile,
    transitionStyle: DEFAULT_APP_PREFERENCES.transitionStyle,
    feedbackMotion: DEFAULT_APP_PREFERENCES.feedbackMotion,
    featuredNavPairStyle: DEFAULT_APP_PREFERENCES.featuredNavPairStyle,
    home: DEFAULT_APP_PREFERENCES.home,
    blogContentManifestPath: DEFAULT_APP_PREFERENCES.blogContentManifestPath,
    portfolioContentManifestPath: DEFAULT_APP_PREFERENCES.portfolioContentManifestPath,
    showcaseContentManifestPath: DEFAULT_APP_PREFERENCES.showcaseContentManifestPath,
    resumeEditor: DEFAULT_APP_PREFERENCES.resumeEditor,
    cyberpunk: DEFAULT_CYBERPUNK_PREFERENCES,
  };
}

function isOneOf<T extends string>(value: unknown, options: readonly T[]): value is T {
  return typeof value === "string" && (options as readonly string[]).includes(value);
}

function normalizeThemeId(themeId: unknown): ThemeId {
  if (themeId === "minimal" || themeId === "cyberpunk" || themeId === "fluent" || themeId === "material") {
    return themeId;
  }

  return DEFAULT_APP_PREFERENCES.themeId;
}

function normalizeColorMode(mode: unknown): ColorMode {
  return mode === "dark" ? "dark" : "light";
}

function normalizeAppMode(mode: unknown): AppMode {
  return mode === "edit" ? "edit" : "view";
}

function normalizeUtilityButtonDisplay(value: unknown) {
  return value === "labels" ? value : DEFAULT_APP_PREFERENCES.utilityButtonDisplay;
}

function normalizePlatformIdentityPreferences(value: unknown): PlatformIdentityPreferences {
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

function normalizeAppearanceDensity(value: unknown): AppPreferences["appearanceDensity"] {
  return isOneOf(value, ["compact", "balanced", "spacious", "presentation"] as const)
    ? value
    : DEFAULT_APP_PREFERENCES.appearanceDensity;
}

function normalizeSurfaceStyle(value: unknown): AppPreferences["surfaceStyle"] {
  return isOneOf(value, ["clean", "layered", "glass", "editorial"] as const)
    ? value
    : DEFAULT_APP_PREFERENCES.surfaceStyle;
}

function normalizeCornerStyle(value: unknown): AppPreferences["cornerStyle"] {
  return isOneOf(value, ["sharp", "soft", "rounded", "geometric"] as const)
    ? value
    : DEFAULT_APP_PREFERENCES.cornerStyle;
}

function normalizeElevationStyle(value: unknown): AppPreferences["elevationStyle"] {
  return isOneOf(value, ["flat", "raised", "floating", "ambient"] as const)
    ? value
    : DEFAULT_APP_PREFERENCES.elevationStyle;
}

function normalizeInteractionStyle(value: unknown): AppPreferences["interactionStyle"] {
  return isOneOf(value, ["quiet", "responsive", "expressive"] as const)
    ? value
    : DEFAULT_APP_PREFERENCES.interactionStyle;
}

function normalizeMotionProfile(value: unknown): AppPreferences["motionProfile"] {
  return isOneOf(value, ["none", "subtle", "smooth", "expressive"] as const)
    ? value
    : DEFAULT_APP_PREFERENCES.motionProfile;
}

function normalizeTransitionStyle(value: unknown): AppPreferences["transitionStyle"] {
  return isOneOf(value, ["fade", "slide", "scale", "reveal"] as const)
    ? value
    : DEFAULT_APP_PREFERENCES.transitionStyle;
}

function normalizeFeedbackMotion(value: unknown): AppPreferences["feedbackMotion"] {
  return isOneOf(value, ["none", "pulse", "slide", "emphasis"] as const)
    ? value
    : DEFAULT_APP_PREFERENCES.feedbackMotion;
}

function normalizeFeaturedNavPairStyle(value: unknown): AppPreferences["featuredNavPairStyle"] {
  return isOneOf(value, ["bridge", "capsule", "split-frame"] as const)
    ? value
    : DEFAULT_APP_PREFERENCES.featuredNavPairStyle;
}

function normalizeBlogContentManifestPath(value: unknown) {
  return typeof value === "string" ? value.trim() : DEFAULT_APP_PREFERENCES.blogContentManifestPath;
}

function normalizeContentManifestPath(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

function normalizeResumeEditorPreferences(value: unknown): ResumeEditorPreferences {
  const candidate = value && typeof value === "object" ? (value as Partial<ResumeEditorPreferences>) : {};

  return {
    splitPaneRatio: normalizeResumeEditorSplitPaneRatio(candidate.splitPaneRatio),
    splitScrollMode: normalizeResumeEditorSplitScrollMode(candidate.splitScrollMode),
  };
}

function normalizeResumeEditorSplitPaneRatio(value: unknown) {
  if (typeof value !== "number" || Number.isNaN(value)) {
    return DEFAULT_RESUME_EDITOR_PREFERENCES.splitPaneRatio;
  }

  return Math.min(68, Math.max(42, Math.round(value)));
}

function normalizeResumeEditorSplitScrollMode(value: unknown): ResumeEditorPreferences["splitScrollMode"] {
  return value === "synced" ? value : DEFAULT_RESUME_EDITOR_PREFERENCES.splitScrollMode;
}

function normalizeHomePreferences(preferences: unknown): HomePreferences {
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

function normalizeHomeContentText(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

function normalizeString(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

function normalizeCyberpunkPreferences(preferences: unknown): CyberpunkPreferences {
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

function normalizeTimelineOverrides(value: unknown): CyberpunkPreferences["timelineOverrides"] {
  if (!value || typeof value !== "object") return {};
  const candidate = value as Partial<Record<TimelineModuleId, unknown>>;
  const overrides: CyberpunkPreferences["timelineOverrides"] = {};
  (['resume', 'blog'] as const).forEach((moduleId) => {
    const normalized = normalizeTimelineAppearanceOverride(candidate[moduleId]);
    if (Object.keys(normalized).length > 0) overrides[moduleId] = normalized;
  });
  return overrides;
}

function normalizeTimelineAppearanceOverride(value: unknown): Partial<TimelineAppearance> {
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
