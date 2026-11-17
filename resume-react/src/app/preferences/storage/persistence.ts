import type { AppPreferences } from "../types";
import { getSharedContentStorage } from "../../storage/SharedContentClient";
import { clampDarkness, coerceAppMode, getModeForDarkness } from "./behavior";
import { DEFAULT_APP_PREFERENCES, DEFAULT_CYBERPUNK_PREFERENCES } from "./defaults";
import {
  APP_PREFERENCES_STORAGE_KEY,
  LEGACY_APP_PREFERENCES_STORAGE_KEY,
  LEGACY_THEME_STORAGE_KEYS,
} from "./keys";
import {
  normalizeAppLocale,
  normalizeAppMode,
  normalizeAppearanceDensity,
  normalizeBlogContentManifestPath,
  normalizeColorMode,
  normalizeContentManifestPath,
  normalizeCornerStyle,
  normalizeCyberpunkPreferences,
  normalizeElevationStyle,
  normalizeFeaturedNavPairStyle,
  normalizeFeedbackMotion,
  normalizeHomePreferences,
  normalizeInteractionStyle,
  normalizeMotionProfile,
  normalizePlatformIdentityPreferences,
  normalizeResumeEditorPreferences,
  normalizeScreenLayoutMode,
  normalizeSurfaceStyle,
  normalizeThemeId,
  normalizeTransitionStyle,
  normalizeUtilityButtonDisplay,
} from "./normalization";

export interface PreferencesStorage {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem?: (key: string) => void;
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
      return mergeSharedContent(parsed);
    }
  }

  const legacySerialized = storage.getItem(LEGACY_APP_PREFERENCES_STORAGE_KEY);

  if (legacySerialized) {
    const parsed = parseStoredPreferences(legacySerialized, allowEditMode);

    if (parsed) {
      return mergeSharedContent(parsed);
    }
  }

  return mergeSharedContent(readLegacyPreferences(storage, allowEditMode));
}

export function writeAppPreferences(preferences: AppPreferences, storage?: PreferencesStorage) {
  if (!storage) {
    return;
  }
  const sharedStorage = getSharedContentStorage();

  storage.setItem(
    APP_PREFERENCES_STORAGE_KEY,
    JSON.stringify({
      locale: normalizeAppLocale(preferences.locale),
      themeId: normalizeThemeId(preferences.themeId),
      mode: normalizeColorMode(preferences.mode),
      darkness: clampDarkness(preferences.darkness),
      appMode: preferences.appMode,
      ...(sharedStorage ? {} : {
        identity: normalizePlatformIdentityPreferences(preferences.identity),
        home: normalizeHomePreferences(preferences.home),
        blogContentManifestPath: normalizeBlogContentManifestPath(preferences.blogContentManifestPath),
        portfolioContentManifestPath: normalizeContentManifestPath(preferences.portfolioContentManifestPath),
        showcaseContentManifestPath: normalizeContentManifestPath(preferences.showcaseContentManifestPath),
      }),
      ...(sharedStorage ? { home: { ...normalizeHomePreferences(preferences.home), content: DEFAULT_APP_PREFERENCES.home.content } } : {}),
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
      screenLayoutMode: normalizeScreenLayoutMode(preferences.screenLayoutMode),
      resumeEditor: normalizeResumeEditorPreferences(preferences.resumeEditor),
      cyberpunk: normalizeCyberpunkPreferences(preferences.cyberpunk),
    }),
  );

  const sharedContent = JSON.stringify({
    version: 1,
    identity: normalizePlatformIdentityPreferences(preferences.identity),
    homeContent: normalizeHomePreferences(preferences.home).content,
    blogContentManifestPath: normalizeBlogContentManifestPath(preferences.blogContentManifestPath),
    portfolioContentManifestPath: normalizeContentManifestPath(preferences.portfolioContentManifestPath),
    showcaseContentManifestPath: normalizeContentManifestPath(preferences.showcaseContentManifestPath),
  });
  if (sharedStorage && sharedStorage.getItem("platform-content-preferences:v1") !== sharedContent) sharedStorage.setItem("platform-content-preferences:v1", sharedContent);

  if (!sharedStorage) {
    storage.removeItem?.(LEGACY_APP_PREFERENCES_STORAGE_KEY);
    storage.removeItem?.(LEGACY_THEME_STORAGE_KEYS.themeId);
    storage.removeItem?.(LEGACY_THEME_STORAGE_KEYS.mode);
    storage.removeItem?.(LEGACY_THEME_STORAGE_KEYS.darkness);
  }
}

export function mergeSharedContent(preferences: AppPreferences): AppPreferences {
  const serialized = getSharedContentStorage()?.getItem("platform-content-preferences:v1");
  if (!serialized) return preferences;
  try {
    const content = JSON.parse(serialized) as Partial<AppPreferences> & { homeContent?: AppPreferences["home"]["content"] };
    return {
      ...preferences,
      identity: normalizePlatformIdentityPreferences(content.identity),
      home: { ...preferences.home, content: normalizeHomePreferences({ ...preferences.home, content: content.homeContent ?? content.home?.content }).content },
      blogContentManifestPath: normalizeBlogContentManifestPath(content.blogContentManifestPath),
      portfolioContentManifestPath: normalizeContentManifestPath(content.portfolioContentManifestPath),
      showcaseContentManifestPath: normalizeContentManifestPath(content.showcaseContentManifestPath),
    };
  } catch { return preferences; }
}

function parseStoredPreferences(serialized: string, allowEditMode: boolean): AppPreferences | null {
  try {
    const parsed = JSON.parse(serialized) as Partial<AppPreferences> | null;

    if (!parsed || typeof parsed !== "object") {
      return null;
    }

    return {
      locale: normalizeAppLocale(parsed.locale),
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
      screenLayoutMode: normalizeScreenLayoutMode(parsed.screenLayoutMode),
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
    locale: DEFAULT_APP_PREFERENCES.locale,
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
    screenLayoutMode: DEFAULT_APP_PREFERENCES.screenLayoutMode,
    home: DEFAULT_APP_PREFERENCES.home,
    blogContentManifestPath: DEFAULT_APP_PREFERENCES.blogContentManifestPath,
    portfolioContentManifestPath: DEFAULT_APP_PREFERENCES.portfolioContentManifestPath,
    showcaseContentManifestPath: DEFAULT_APP_PREFERENCES.showcaseContentManifestPath,
    resumeEditor: DEFAULT_APP_PREFERENCES.resumeEditor,
    cyberpunk: DEFAULT_CYBERPUNK_PREFERENCES,
  };
}
