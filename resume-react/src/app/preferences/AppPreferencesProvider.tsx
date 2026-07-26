/* eslint-disable react-refresh/only-export-components */
import {
  useCallback,
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { AppMode, ColorMode, ThemeId } from "../../content/types";
import type { PlatformIdentityPreferences } from "../identity/types";
import {
  DEFAULT_APP_PREFERENCES,
  clampDarkness,
  coerceAppMode,
  getBrowserPreferencesStorage,
  getDarknessForModeSwitch,
  readAppPreferences,
  writeAppPreferences,
  type PreferencesStorage,
} from "./storage";
import { getThemeScopeProps } from "./themeScope";
import type {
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
} from "./types";
import type { TimelineAppearance, TimelineModuleId } from "./types";
import { resetTimelineAppearanceOverride, setTimelineAppearanceValue } from "./timelineAppearance";

interface AppPreferencesContextValue extends AppPreferences {
  isEditModeAvailable: boolean;
  isUtilityRailOpen: boolean;
  isSettingsPanelOpen: boolean;
  activeSettingsSection: SettingsSectionId;
  setThemeId: (themeId: ThemeId) => void;
  setMode: (mode: ColorMode) => void;
  setDarkness: (darkness: number) => void;
  setAppMode: (appMode: AppMode) => void;
  setIdentityPreference: <K extends keyof PlatformIdentityPreferences>(
    key: K,
    value: PlatformIdentityPreferences[K],
  ) => void;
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
  setHomePreference: <K extends keyof Omit<HomePreferences, "content">>(
    key: K,
    value: HomePreferences[K],
  ) => void;
  setHomeContentPreference: <K extends keyof HomePreferences["content"]>(
    key: K,
    value: HomePreferences["content"][K],
  ) => void;
  resetHomeContentPreferences: () => void;
  setBlogContentManifestPath: (path: string) => void;
  setPortfolioContentManifestPath: (path: string) => void;
  setShowcaseContentManifestPath: (path: string) => void;
  setResumeEditorPreference: <K extends keyof ResumeEditorPreferences>(
    key: K,
    value: ResumeEditorPreferences[K],
  ) => void;
  setTimelineAppearance: <K extends keyof TimelineAppearance>(target: "global" | TimelineModuleId, key: K, value: TimelineAppearance[K]) => void;
  resetTimelineAppearance: (moduleId: TimelineModuleId) => void;
  setCyberpunkPreference: <K extends keyof CyberpunkPreferences>(
    key: K,
    value: CyberpunkPreferences[K],
  ) => void;
  setActiveSettingsSection: (sectionId: SettingsSectionId) => void;
  toggleUtilityRail: () => void;
  closeUtilityRail: () => void;
  openSettingsPanel: (sectionId?: SettingsSectionId) => void;
  closeSettingsPanel: () => void;
}

const AppPreferencesContext = createContext<AppPreferencesContextValue | undefined>(undefined);

export function AppPreferencesProvider({
  children,
  storage,
  allowEditMode = import.meta.env.DEV,
}: {
  children: ReactNode;
  storage?: PreferencesStorage;
  allowEditMode?: boolean;
}) {
  const resolvedStorage = storage ?? getBrowserPreferencesStorage();
  const [preferences, setPreferences] = useState<AppPreferences>(() =>
    readAppPreferences(resolvedStorage, allowEditMode),
  );
  const [isUtilityRailOpen, setIsUtilityRailOpen] = useState(false);
  const [isSettingsPanelOpen, setIsSettingsPanelOpen] = useState(false);
  const [activeSettingsSection, setActiveSettingsSection] = useState<SettingsSectionId>("appearance");
  const toggleUtilityRail = useCallback(() => setIsUtilityRailOpen((current) => !current), []);
  const closeUtilityRail = useCallback(() => setIsUtilityRailOpen(false), []);
  const closeSettingsPanel = useCallback(() => setIsSettingsPanelOpen(false), []);
  const openSettingsPanel = useCallback((sectionId: SettingsSectionId = "appearance") => {
    setActiveSettingsSection(sectionId);
    setIsUtilityRailOpen(false);
    setIsSettingsPanelOpen(true);
  }, []);

  useEffect(() => {
    setPreferences((current) => {
      const appMode = coerceAppMode(current.appMode, allowEditMode);
      return appMode === current.appMode ? current : { ...current, appMode };
    });
  }, [allowEditMode]);

  useEffect(() => {
    writeAppPreferences(preferences, resolvedStorage);

    if (typeof document !== "undefined") {
      const root = document.documentElement;
      root.dataset.theme = preferences.themeId;
      root.dataset.mode = preferences.mode;
      root.dataset.appMode = preferences.appMode;
      root.dataset.identityMode = preferences.identity.mode;
      root.dataset.uiDensity = preferences.appearanceDensity;
      root.dataset.uiSurface = preferences.surfaceStyle;
      root.dataset.uiCorners = preferences.cornerStyle;
      root.dataset.uiElevation = preferences.elevationStyle;
      root.dataset.uiInteraction = preferences.interactionStyle;
      root.dataset.uiMotion = preferences.motionProfile;
      root.dataset.uiTransition = preferences.transitionStyle;
      root.dataset.uiFeedbackMotion = preferences.feedbackMotion;
      root.dataset.uiFeaturedNavPair = preferences.featuredNavPairStyle;
      root.dataset.uiLayout = preferences.screenLayoutMode;
      root.dataset.homeLayout = preferences.home.layoutPresetId;
      root.dataset.homeHero = preferences.home.heroPresetId;
      root.dataset.homeVisual = preferences.home.visualPresetId;
      root.dataset.homeProjects = preferences.home.projectDisplayId;
      root.dataset.homeWriting = preferences.home.writingDisplayId;
      root.dataset.cpAccent = preferences.cyberpunk.accentSchemeId;
      root.dataset.cpNavigation = preferences.cyberpunk.navigationPresetId;
      root.dataset.cpButton = preferences.cyberpunk.buttonPresetId;
      root.dataset.cpField = preferences.cyberpunk.fieldPresetId;
      root.dataset.cpToggle = preferences.cyberpunk.togglePresetId;
      root.dataset.cpSlider = preferences.cyberpunk.sliderPresetId;
      root.dataset.cpAvatar = preferences.cyberpunk.avatarPresetId;
      root.dataset.cpTag = preferences.cyberpunk.tagPresetId;
      root.dataset.cpProgress = preferences.cyberpunk.progressPresetId;
      root.dataset.cpCard = preferences.cyberpunk.cardPresetId;
      root.dataset.cpTimeline = preferences.cyberpunk.timelinePresetId;
      root.dataset.cpTimelineLayout = preferences.cyberpunk.timelineLayoutId;
      root.dataset.cpTimelineDensity = preferences.cyberpunk.timelineDensityId;
      root.dataset.cpTimelineMarker = preferences.cyberpunk.timelineMarkerId;
      root.dataset.cpTimelineConnector = preferences.cyberpunk.timelineConnectorId;
      root.dataset.cpTimelineMotion = preferences.cyberpunk.timelineMotionId;
      root.dataset.cpTimelineDetails = preferences.cyberpunk.timelineDetailsMode;
      root.dataset.cpFeedback = preferences.cyberpunk.feedbackPresetId;
    }
  }, [preferences, resolvedStorage]);

  const value = useMemo<AppPreferencesContextValue>(
    () => ({
      ...preferences,
      isEditModeAvailable: allowEditMode,
      isUtilityRailOpen,
      isSettingsPanelOpen,
      activeSettingsSection,
      setThemeId: (themeId) => setPreferences((current) => ({ ...current, themeId })),
      setMode: (mode) =>
        setPreferences((current) => ({
          ...current,
          mode,
          darkness: getDarknessForModeSwitch(current.darkness, mode),
        })),
      setDarkness: (darkness) =>
        setPreferences((current) => ({
          ...current,
          darkness: clampDarkness(darkness),
        })),
      setAppMode: (appMode) =>
        setPreferences((current) => ({
          ...current,
          appMode: coerceAppMode(appMode, allowEditMode),
        })),
      setIdentityPreference: (key, value) => setPreferences((current) => ({
        ...current,
        identity: {
          ...current.identity,
          [key]: value,
        },
      })),
      setUtilityButtonDisplay: (utilityButtonDisplay) => setPreferences((current) => ({ ...current, utilityButtonDisplay })),
      setAppearanceDensity: (appearanceDensity) => setPreferences((current) => ({ ...current, appearanceDensity })),
      setSurfaceStyle: (surfaceStyle) => setPreferences((current) => ({ ...current, surfaceStyle })),
      setCornerStyle: (cornerStyle) => setPreferences((current) => ({ ...current, cornerStyle })),
      setElevationStyle: (elevationStyle) => setPreferences((current) => ({ ...current, elevationStyle })),
      setInteractionStyle: (interactionStyle) => setPreferences((current) => ({ ...current, interactionStyle })),
      setMotionProfile: (motionProfile) => setPreferences((current) => ({ ...current, motionProfile })),
      setTransitionStyle: (transitionStyle) => setPreferences((current) => ({ ...current, transitionStyle })),
      setFeedbackMotion: (feedbackMotion) => setPreferences((current) => ({ ...current, feedbackMotion })),
      setFeaturedNavPairStyle: (featuredNavPairStyle) => setPreferences((current) => ({ ...current, featuredNavPairStyle })),
      setScreenLayoutMode: (screenLayoutMode) => setPreferences((current) => ({ ...current, screenLayoutMode })),
      setHomePreference: (key, value) => setPreferences((current) => ({
        ...current,
        home: {
          ...current.home,
          [key]: value,
        },
      })),
      setHomeContentPreference: (key, value) => setPreferences((current) => ({
        ...current,
        home: {
          ...current.home,
          content: {
            ...current.home.content,
            [key]: value,
          },
        },
      })),
      resetHomeContentPreferences: () => setPreferences((current) => ({
        ...current,
        home: {
          ...current.home,
          content: DEFAULT_APP_PREFERENCES.home.content,
        },
      })),
      setBlogContentManifestPath: (blogContentManifestPath) => setPreferences((current) => ({ ...current, blogContentManifestPath })),
      setPortfolioContentManifestPath: (portfolioContentManifestPath) => setPreferences((current) => ({ ...current, portfolioContentManifestPath })),
      setShowcaseContentManifestPath: (showcaseContentManifestPath) => setPreferences((current) => ({ ...current, showcaseContentManifestPath })),
      setResumeEditorPreference: (key, value) => setPreferences((current) => ({
        ...current,
        resumeEditor: {
          ...current.resumeEditor,
          [key]: value,
        },
      })),
      setTimelineAppearance: (target, key, value) => setPreferences((current) => ({
        ...current,
        cyberpunk: setTimelineAppearanceValue(current.cyberpunk, target, key, value),
      })),
      resetTimelineAppearance: (moduleId) => setPreferences((current) => ({
        ...current,
        cyberpunk: resetTimelineAppearanceOverride(current.cyberpunk, moduleId),
      })),
      setCyberpunkPreference: (key, value) =>
        setPreferences((current) => ({
          ...current,
          cyberpunk: {
            ...current.cyberpunk,
            [key]: value,
          },
        })),
      setActiveSettingsSection,
      toggleUtilityRail,
      closeUtilityRail,
      openSettingsPanel,
      closeSettingsPanel,
    }),
    [
      activeSettingsSection,
      allowEditMode,
      closeSettingsPanel,
      closeUtilityRail,
      isSettingsPanelOpen,
      isUtilityRailOpen,
      openSettingsPanel,
      preferences,
      toggleUtilityRail,
    ],
  );

  return (
    <AppPreferencesContext.Provider value={value}>
      <div className="theme-scope" {...getThemeScopeProps(preferences)}>
        {children}
      </div>
    </AppPreferencesContext.Provider>
  );
}

export function useAppPreferences() {
  const context = useContext(AppPreferencesContext);

  if (!context) {
    throw new Error("useAppPreferences must be used within AppPreferencesProvider.");
  }

  return context;
}

export { DEFAULT_APP_PREFERENCES };
