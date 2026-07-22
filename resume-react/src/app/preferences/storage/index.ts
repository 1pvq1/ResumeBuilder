export {
  APP_PREFERENCES_STORAGE_KEY,
  LEGACY_APP_PREFERENCES_STORAGE_KEY,
  LEGACY_THEME_STORAGE_KEYS,
} from "./keys";

export {
  DEFAULT_APP_PREFERENCES,
  DEFAULT_CYBERPUNK_PREFERENCES,
  DEFAULT_HOME_PREFERENCES,
  DEFAULT_RESUME_EDITOR_PREFERENCES,
  DEFAULT_PLATFORM_IDENTITY_PREFERENCES,
} from "./defaults";

export {
  clampDarkness,
  getModeForDarkness,
  getDarknessForModeSwitch,
  getThemeBrightness,
  coerceAppMode,
} from "./behavior";

export { getBrowserPreferencesStorage, readAppPreferences, writeAppPreferences } from "./persistence";
export type { PreferencesStorage } from "./persistence";
