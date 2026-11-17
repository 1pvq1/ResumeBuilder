import type { PlatformIdentityPreferences } from "../../identity/types";
import type { AppPreferences, CyberpunkPreferences, HomePreferences, ResumeEditorPreferences } from "../types";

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
  previewLayout: "default",
  previewZoom: "fit-width",
  splitPaneRatio: 56,
  entryLayout: "adaptive",
  expandedRailGroupIds: ["data-sections", "look-appearance", "look-overrides"],
};

export const DEFAULT_PLATFORM_IDENTITY_PREFERENCES: PlatformIdentityPreferences = {
  mode: "placeholder",
  placeholderFamilyId: "localized",
  selectedResumeNameCandidateId: "",
  customDisplayName: "",
  nickname: "",
};

export const DEFAULT_APP_PREFERENCES: AppPreferences = {
  locale: "en",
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
  screenLayoutMode: "auto",
  home: DEFAULT_HOME_PREFERENCES,
  blogContentManifestPath: "",
  portfolioContentManifestPath: "",
  showcaseContentManifestPath: "",
  resumeEditor: DEFAULT_RESUME_EDITOR_PREFERENCES,
  cyberpunk: DEFAULT_CYBERPUNK_PREFERENCES,
};
