/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useEffect, useMemo, useSyncExternalStore, type ReactNode } from "react";
import type { AppMode, ColorMode, ThemeId } from "@domain/platform/module";
import type { PlatformIdentityPreferences } from "@app/identity/types";
import {
  DEFAULT_APP_PREFERENCES,
  clampDarkness,
  coerceAppMode,
  getBrowserPreferencesStorage,
  getDarknessForModeSwitch,
  type PreferencesStorage,
} from "@app/preferences/storage";
import type {
  AppLocale,
  AppPreferences,
  AppearanceDensityId,
  CornerStyleId,
  CyberpunkPreferences,
  ElevationStyleId,
  FeedbackMotionId,
  FeaturedNavPairStyleId,
  HomePreferences,
  InteractionStyleId,
  MotionProfileId,
  ResumeEditorPreferences,
  ScreenLayoutModeId,
  SettingsSectionId,
  SurfaceStyleId,
  TransitionStyleId,
  UtilityButtonDisplay,
} from "@app/preferences/types";
import type { TimelineAppearance, TimelineModuleId } from "@app/preferences/types";
import { resetTimelineAppearanceOverride, setTimelineAppearanceValue } from "@app/preferences/timelineAppearance";
import { getThemeScopeProps } from "@app/preferences/themeScope";
import { PreferenceDomSynchronizer } from "./dom/PreferenceDomSynchronizer";
import { createAppPreferencesStore } from "./store/AppPreferencesStore";
import { mergeSharedContent } from "@app/preferences/storage/persistence";
import { createShellUiStore, type ShellUiState } from "./store/ShellUiStore";
import type { ObservableStore } from "./store/createObservableStore";
import { useStoreSelector } from "./store/useStoreSelector";

interface PreferenceStores {
  preferences: ObservableStore<AppPreferences>;
  shellUi: ObservableStore<ShellUiState>;
  isEditModeAvailable: boolean;
}

interface AppPreferenceActions {
  setLocale: (locale: AppLocale) => void;
  setThemeId: (themeId: ThemeId) => void;
  setMode: (mode: ColorMode) => void;
  setDarkness: (darkness: number) => void;
  setAppMode: (appMode: AppMode) => void;
  setIdentityPreference: <K extends keyof PlatformIdentityPreferences>(key: K, value: PlatformIdentityPreferences[K]) => void;
  setUtilityButtonDisplay: (display: UtilityButtonDisplay) => void;
  setAppearanceDensity: (density: AppearanceDensityId) => void;
  setSurfaceStyle: (style: SurfaceStyleId) => void;
  setCornerStyle: (style: CornerStyleId) => void;
  setElevationStyle: (style: ElevationStyleId) => void;
  setInteractionStyle: (style: InteractionStyleId) => void;
  setMotionProfile: (profile: MotionProfileId) => void;
  setTransitionStyle: (style: TransitionStyleId) => void;
  setFeedbackMotion: (motion: FeedbackMotionId) => void;
  setFeaturedNavPairStyle: (style: FeaturedNavPairStyleId) => void;
  setScreenLayoutMode: (mode: ScreenLayoutModeId) => void;
  setHomePreference: <K extends keyof Omit<HomePreferences, "content">>(key: K, value: HomePreferences[K]) => void;
  setHomeContentPreference: <K extends keyof HomePreferences["content"]>(key: K, value: HomePreferences["content"][K]) => void;
  resetHomeContentPreferences: () => void;
  setBlogContentManifestPath: (path: string) => void;
  setPortfolioContentManifestPath: (path: string) => void;
  setShowcaseContentManifestPath: (path: string) => void;
  setResumeEditorPreference: <K extends keyof ResumeEditorPreferences>(key: K, value: ResumeEditorPreferences[K]) => void;
  setTimelineAppearance: <K extends keyof TimelineAppearance>(target: "global" | TimelineModuleId, key: K, value: TimelineAppearance[K]) => void;
  resetTimelineAppearance: (moduleId: TimelineModuleId) => void;
  setCyberpunkPreference: <K extends keyof CyberpunkPreferences>(key: K, value: CyberpunkPreferences[K]) => void;
  setActiveSettingsSection: (sectionId: SettingsSectionId) => void;
  toggleUtilityRail: () => void;
  closeUtilityRail: () => void;
  openSettingsPanel: (sectionId?: SettingsSectionId) => void;
  closeSettingsPanel: () => void;
}

export interface AppPreferencesContextValue extends AppPreferences, ShellUiState, AppPreferenceActions {
  isEditModeAvailable: boolean;
}

const AppPreferencesContext = createContext<PreferenceStores | undefined>(undefined);
const AppPreferenceActionsContext = createContext<AppPreferenceActions | undefined>(undefined);

export function AppPreferencesProvider({ children, storage, allowEditMode = import.meta.env.DEV }: { children: ReactNode; storage?: PreferencesStorage; allowEditMode?: boolean }) {
  const resolvedStorage = storage ?? getBrowserPreferencesStorage();
  const stores = useMemo<PreferenceStores>(() => ({
    preferences: createAppPreferencesStore(resolvedStorage, allowEditMode),
    shellUi: createShellUiStore(),
    isEditModeAvailable: allowEditMode,
  }), [allowEditMode, resolvedStorage]);

  useEffect(() => {
    stores.preferences.setSnapshot((current) => {
      const appMode = coerceAppMode(current.appMode, allowEditMode);
      return appMode === current.appMode ? current : { ...current, appMode };
    });
  }, [allowEditMode, stores]);

  useEffect(() => {
    const refresh = (event: Event) => {
      if ((event as CustomEvent<string | null>).detail !== "platform-content-preferences:v1") return;
      stores.preferences.setSnapshot((current) => mergeSharedContent(current));
    };
    window.addEventListener("shared-content-record", refresh);
    return () => window.removeEventListener("shared-content-record", refresh);
  }, [stores]);

  const actions = useMemo<AppPreferenceActions>(() => {
    const updatePreferences = (updater: (current: AppPreferences) => AppPreferences) => stores.preferences.setSnapshot(updater);
    const updateShell = (updater: (current: ShellUiState) => ShellUiState) => stores.shellUi.setSnapshot(updater);

    return {
      setLocale: (locale) => updatePreferences((current) => ({ ...current, locale })),
      setThemeId: (themeId) => updatePreferences((current) => ({ ...current, themeId })),
      setMode: (mode) => updatePreferences((current) => ({ ...current, mode, darkness: getDarknessForModeSwitch(current.darkness, mode) })),
      setDarkness: (darkness) => updatePreferences((current) => ({ ...current, darkness: clampDarkness(darkness) })),
      setAppMode: (appMode) => updatePreferences((current) => ({ ...current, appMode: coerceAppMode(appMode, allowEditMode) })),
      setIdentityPreference: (key, value) => updatePreferences((current) => ({ ...current, identity: { ...current.identity, [key]: value } })),
      setUtilityButtonDisplay: (utilityButtonDisplay) => updatePreferences((current) => ({ ...current, utilityButtonDisplay })),
      setAppearanceDensity: (appearanceDensity) => updatePreferences((current) => ({ ...current, appearanceDensity })),
      setSurfaceStyle: (surfaceStyle) => updatePreferences((current) => ({ ...current, surfaceStyle })),
      setCornerStyle: (cornerStyle) => updatePreferences((current) => ({ ...current, cornerStyle })),
      setElevationStyle: (elevationStyle) => updatePreferences((current) => ({ ...current, elevationStyle })),
      setInteractionStyle: (interactionStyle) => updatePreferences((current) => ({ ...current, interactionStyle })),
      setMotionProfile: (motionProfile) => updatePreferences((current) => ({ ...current, motionProfile })),
      setTransitionStyle: (transitionStyle) => updatePreferences((current) => ({ ...current, transitionStyle })),
      setFeedbackMotion: (feedbackMotion) => updatePreferences((current) => ({ ...current, feedbackMotion })),
      setFeaturedNavPairStyle: (featuredNavPairStyle) => updatePreferences((current) => ({ ...current, featuredNavPairStyle })),
      setScreenLayoutMode: (screenLayoutMode) => updatePreferences((current) => ({ ...current, screenLayoutMode })),
      setHomePreference: (key, value) => updatePreferences((current) => ({ ...current, home: { ...current.home, [key]: value } })),
      setHomeContentPreference: (key, value) => updatePreferences((current) => ({ ...current, home: { ...current.home, content: { ...current.home.content, [key]: value } } })),
      resetHomeContentPreferences: () => updatePreferences((current) => ({ ...current, home: { ...current.home, content: DEFAULT_APP_PREFERENCES.home.content } })),
      setBlogContentManifestPath: (blogContentManifestPath) => updatePreferences((current) => ({ ...current, blogContentManifestPath })),
      setPortfolioContentManifestPath: (portfolioContentManifestPath) => updatePreferences((current) => ({ ...current, portfolioContentManifestPath })),
      setShowcaseContentManifestPath: (showcaseContentManifestPath) => updatePreferences((current) => ({ ...current, showcaseContentManifestPath })),
      setResumeEditorPreference: (key, value) => updatePreferences((current) => ({ ...current, resumeEditor: { ...current.resumeEditor, [key]: value } })),
      setTimelineAppearance: (target, key, value) => updatePreferences((current) => ({ ...current, cyberpunk: setTimelineAppearanceValue(current.cyberpunk, target, key, value) })),
      resetTimelineAppearance: (moduleId) => updatePreferences((current) => ({ ...current, cyberpunk: resetTimelineAppearanceOverride(current.cyberpunk, moduleId) })),
      setCyberpunkPreference: (key, value) => updatePreferences((current) => ({ ...current, cyberpunk: { ...current.cyberpunk, [key]: value } })),
      setActiveSettingsSection: (activeSettingsSection) => updateShell((current) => ({ ...current, activeSettingsSection })),
      toggleUtilityRail: () => updateShell((current) => ({ ...current, isUtilityRailOpen: !current.isUtilityRailOpen })),
      closeUtilityRail: () => updateShell((current) => ({ ...current, isUtilityRailOpen: false })),
      openSettingsPanel: (sectionId = "appearance") => updateShell((current) => ({ ...current, activeSettingsSection: sectionId, isUtilityRailOpen: false, isSettingsPanelOpen: true })),
      closeSettingsPanel: () => updateShell((current) => ({ ...current, isSettingsPanelOpen: false })),
    };
  }, [allowEditMode, stores]);

  const preferences = useSyncExternalStore(stores.preferences.subscribe, stores.preferences.getSnapshot, stores.preferences.getSnapshot);

  useEffect(() => {
    if (typeof document === "undefined") {
      return;
    }

    document.documentElement.lang = preferences.locale;
    document.documentElement.setAttribute("data-app-locale", preferences.locale);
  }, [preferences.locale]);

  return (
    <AppPreferencesContext.Provider value={stores}>
      <AppPreferenceActionsContext.Provider value={actions}>
        <PreferenceDomSynchronizer preferencesStore={stores.preferences} storage={resolvedStorage} />
        <div className="theme-scope" {...getThemeScopeProps(preferences)}>{children}</div>
      </AppPreferenceActionsContext.Provider>
    </AppPreferencesContext.Provider>
  );
}

function usePreferenceStores() {
  const context = useContext(AppPreferencesContext);
  if (!context) throw new Error("Preference hooks must be used inside AppPreferencesProvider.");
  return context;
}

export function usePreferenceSelector<T>(
  selector: (preferences: AppPreferences) => T,
  isEqual: (left: T, right: T) => boolean = Object.is,
) {
  const { preferences } = usePreferenceStores();
  return useStoreSelector(preferences, selector, isEqual);
}

export function useShellUi<T>(
  selector: (shellUi: ShellUiState) => T,
  isEqual: (left: T, right: T) => boolean = Object.is,
) {
  const { shellUi } = usePreferenceStores();
  return useStoreSelector(shellUi, selector, isEqual);
}

export function usePreferenceActions() {
  const context = useContext(AppPreferenceActionsContext);
  if (!context) throw new Error("Preference hooks must be used inside AppPreferencesProvider.");
  return context;
}

export function useAppPreferences(): AppPreferencesContextValue {
  const stores = usePreferenceStores();
  const preferences = usePreferenceSelector((current) => current);
  const shellUi = useShellUi((current) => current);
  const actions = usePreferenceActions();
  return { ...preferences, ...shellUi, ...actions, isEditModeAvailable: stores.isEditModeAvailable };
}

export { DEFAULT_APP_PREFERENCES };
