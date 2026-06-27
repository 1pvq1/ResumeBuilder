import type { AppMode, ColorMode, ThemeId } from "../../content/types";
import type { AppPreferences, CyberpunkPreferences } from "./types";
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

export const DEFAULT_APP_PREFERENCES: AppPreferences = {
  themeId: "minimal",
  mode: "light",
  darkness: 0,
  appMode: "view",
  utilityButtonDisplay: "icons",
  blogContentManifestPath: "",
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
      utilityButtonDisplay: normalizeUtilityButtonDisplay(preferences.utilityButtonDisplay),
      blogContentManifestPath: normalizeBlogContentManifestPath(preferences.blogContentManifestPath),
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
      utilityButtonDisplay: normalizeUtilityButtonDisplay(parsed.utilityButtonDisplay),
      blogContentManifestPath: normalizeBlogContentManifestPath(parsed.blogContentManifestPath),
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
    utilityButtonDisplay: DEFAULT_APP_PREFERENCES.utilityButtonDisplay,
    blogContentManifestPath: DEFAULT_APP_PREFERENCES.blogContentManifestPath,
    cyberpunk: DEFAULT_CYBERPUNK_PREFERENCES,
  };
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

function normalizeBlogContentManifestPath(value: unknown) {
  return typeof value === "string" ? value.trim() : DEFAULT_APP_PREFERENCES.blogContentManifestPath;
}

function normalizeCyberpunkPreferences(preferences: unknown): CyberpunkPreferences {
  const candidate = preferences && typeof preferences === "object" ? (preferences as Partial<CyberpunkPreferences>) : {};

  return {
    accentSchemeId:
      candidate.accentSchemeId === "violet-cyan" || candidate.accentSchemeId === "signal-yellow"
        ? candidate.accentSchemeId
        : DEFAULT_CYBERPUNK_PREFERENCES.accentSchemeId,
    navigationPresetId:
      candidate.navigationPresetId === "segmented" || candidate.navigationPresetId === "rail"
        ? candidate.navigationPresetId
        : DEFAULT_CYBERPUNK_PREFERENCES.navigationPresetId,
    buttonPresetId:
      candidate.buttonPresetId === "pulse" || candidate.buttonPresetId === "signal"
        ? candidate.buttonPresetId
        : DEFAULT_CYBERPUNK_PREFERENCES.buttonPresetId,
    fieldPresetId:
      candidate.fieldPresetId === "scanner" || candidate.fieldPresetId === "socket"
        ? candidate.fieldPresetId
        : DEFAULT_CYBERPUNK_PREFERENCES.fieldPresetId,
    togglePresetId:
      candidate.togglePresetId === "halo" || candidate.togglePresetId === "signal"
        ? candidate.togglePresetId
        : DEFAULT_CYBERPUNK_PREFERENCES.togglePresetId,
    sliderPresetId:
      candidate.sliderPresetId === "segmented" || candidate.sliderPresetId === "bracket"
        ? candidate.sliderPresetId
        : DEFAULT_CYBERPUNK_PREFERENCES.sliderPresetId,
    avatarPresetId:
      candidate.avatarPresetId === "hex" || candidate.avatarPresetId === "clipped"
        ? candidate.avatarPresetId
        : DEFAULT_CYBERPUNK_PREFERENCES.avatarPresetId,
    tagPresetId:
      candidate.tagPresetId === "angular" || candidate.tagPresetId === "alert"
        ? candidate.tagPresetId
        : DEFAULT_CYBERPUNK_PREFERENCES.tagPresetId,
    progressPresetId:
      candidate.progressPresetId === "segmented" || candidate.progressPresetId === "radial"
        ? candidate.progressPresetId
        : DEFAULT_CYBERPUNK_PREFERENCES.progressPresetId,
    cardPresetId:
      candidate.cardPresetId === "info" || candidate.cardPresetId === "profile"
        ? candidate.cardPresetId
        : DEFAULT_CYBERPUNK_PREFERENCES.cardPresetId,
    timelinePresetId:
      candidate.timelinePresetId === "checkpoint" || candidate.timelinePresetId === "arrow-strip" || candidate.timelinePresetId === "signal-rail"
        ? candidate.timelinePresetId
        : DEFAULT_CYBERPUNK_PREFERENCES.timelinePresetId,
    timelineLayoutId:
      candidate.timelineLayoutId === "alternating"
        ? candidate.timelineLayoutId
        : DEFAULT_CYBERPUNK_PREFERENCES.timelineLayoutId,
    timelineDensityId:
      candidate.timelineDensityId === "compact" || candidate.timelineDensityId === "spacious"
        ? candidate.timelineDensityId
        : DEFAULT_CYBERPUNK_PREFERENCES.timelineDensityId,
    timelineMarkerId:
      candidate.timelineMarkerId === "hex" || candidate.timelineMarkerId === "diamond"
        ? candidate.timelineMarkerId
        : DEFAULT_CYBERPUNK_PREFERENCES.timelineMarkerId,
    timelineConnectorId:
      candidate.timelineConnectorId === "segmented" || candidate.timelineConnectorId === "beam"
        ? candidate.timelineConnectorId
        : DEFAULT_CYBERPUNK_PREFERENCES.timelineConnectorId,
    timelineMotionId:
      candidate.timelineMotionId === "signal-sweep"
        ? candidate.timelineMotionId
        : DEFAULT_CYBERPUNK_PREFERENCES.timelineMotionId,
    timelineDetailsMode:
      candidate.timelineDetailsMode === "collapsible"
        ? candidate.timelineDetailsMode
        : DEFAULT_CYBERPUNK_PREFERENCES.timelineDetailsMode,
    timelineOverrides: normalizeTimelineOverrides(candidate.timelineOverrides),
    feedbackPresetId:
      candidate.feedbackPresetId === "toast" || candidate.feedbackPresetId === "alert"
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
  if (candidate.presetId === "node-link" || candidate.presetId === "checkpoint" || candidate.presetId === "arrow-strip" || candidate.presetId === "signal-rail") appearance.presetId = candidate.presetId;
  if (candidate.layoutId === "rail" || candidate.layoutId === "alternating") appearance.layoutId = candidate.layoutId;
  if (candidate.densityId === "compact" || candidate.densityId === "comfortable" || candidate.densityId === "spacious") appearance.densityId = candidate.densityId;
  if (candidate.markerId === "node" || candidate.markerId === "hex" || candidate.markerId === "diamond") appearance.markerId = candidate.markerId;
  if (candidate.connectorId === "solid" || candidate.connectorId === "segmented" || candidate.connectorId === "beam") appearance.connectorId = candidate.connectorId;
  if (candidate.motionId === "still" || candidate.motionId === "signal-sweep") appearance.motionId = candidate.motionId;
  if (candidate.detailsMode === "expanded" || candidate.detailsMode === "collapsible") appearance.detailsMode = candidate.detailsMode;
  return appearance;
}
