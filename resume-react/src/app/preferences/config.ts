import { APP_UI_STRINGS } from "../i18n/appStrings";
import type { ThemeId } from "../../content/types";
import type {
  CyberpunkAccentSchemeId,
  CyberpunkAvatarPresetId,
  CyberpunkButtonPresetId,
  CyberpunkCardPresetId,
  CyberpunkFeedbackPresetId,
  CyberpunkFieldPresetId,
  CyberpunkNavigationPresetId,
  CyberpunkProgressPresetId,
  CyberpunkSliderPresetId,
  CyberpunkTagPresetId,
  CyberpunkTimelinePresetId,
  CyberpunkTimelineLayoutId,
  CyberpunkTimelineDensityId,
  CyberpunkTimelineMarkerId,
  CyberpunkTimelineConnectorId,
  CyberpunkTimelineMotionId,
  CyberpunkTimelineDetailsMode,
  CyberpunkTogglePresetId,
  AppLocale,
  AppearanceDensityId,
  CornerStyleId,
  ElevationStyleId,
  FeedbackMotionId,
  FeaturedNavPairStyleId,
  HomeHeroPresetId,
  HomeLayoutPresetId,
  HomeProjectDisplayId,
  HomeVisualPresetId,
  HomeWritingDisplayId,
  InteractionStyleId,
  MotionProfileId,
  PreferenceOption,
  ScreenLayoutModeId,
  SettingsSectionDefinition,
  SurfaceStyleId,
  TransitionStyleId,
} from "./types";
import type { DisplayNameMode, PlaceholderFamilyId } from "../identity/types";

export const themeOptions: Array<{ id: ThemeId; label: string }> = [
  { id: "minimal", label: "Minimal" },
  { id: "cyberpunk", label: "Cyberpunk" },
  { id: "fluent", label: "Fluent" },
  { id: "material", label: "Material" },
];

export const languageOptions: PreferenceOption<AppLocale>[] = [
  { id: "en", label: APP_UI_STRINGS.en.interfaceLocaleLabels.en },
  { id: "zh", label: APP_UI_STRINGS.en.interfaceLocaleLabels.zh },
  { id: "fr", label: APP_UI_STRINGS.en.interfaceLocaleLabels.fr },
  { id: "ru", label: APP_UI_STRINGS.en.interfaceLocaleLabels.ru },
];

export const appearanceDensityOptions: PreferenceOption<AppearanceDensityId>[] = [
  { id: "compact", label: "Compact" },
  { id: "balanced", label: "Balanced" },
  { id: "spacious", label: "Spacious" },
  { id: "presentation", label: "Presentation" },
];

export const surfaceStyleOptions: PreferenceOption<SurfaceStyleId>[] = [
  { id: "clean", label: "Clean" },
  { id: "layered", label: "Layered" },
  { id: "glass", label: "Glass" },
  { id: "editorial", label: "Editorial" },
];

export const cornerStyleOptions: PreferenceOption<CornerStyleId>[] = [
  { id: "sharp", label: "Sharp" },
  { id: "soft", label: "Soft" },
  { id: "rounded", label: "Rounded" },
  { id: "geometric", label: "Geometric" },
];

export const elevationStyleOptions: PreferenceOption<ElevationStyleId>[] = [
  { id: "flat", label: "Flat" },
  { id: "raised", label: "Raised" },
  { id: "floating", label: "Floating" },
  { id: "ambient", label: "Ambient" },
];

export const interactionStyleOptions: PreferenceOption<InteractionStyleId>[] = [
  { id: "quiet", label: "Quiet" },
  { id: "responsive", label: "Responsive" },
  { id: "expressive", label: "Expressive" },
];

export const motionProfileOptions: PreferenceOption<MotionProfileId>[] = [
  { id: "none", label: "None" },
  { id: "subtle", label: "Subtle" },
  { id: "smooth", label: "Smooth" },
  { id: "expressive", label: "Expressive" },
];

export const transitionStyleOptions: PreferenceOption<TransitionStyleId>[] = [
  { id: "fade", label: "Fade" },
  { id: "slide", label: "Slide" },
  { id: "scale", label: "Scale" },
  { id: "reveal", label: "Reveal" },
];

export const feedbackMotionOptions: PreferenceOption<FeedbackMotionId>[] = [
  { id: "none", label: "None" },
  { id: "pulse", label: "Pulse" },
  { id: "slide", label: "Slide" },
  { id: "emphasis", label: "Emphasis" },
];

export const featuredNavPairStyleOptions: PreferenceOption<FeaturedNavPairStyleId>[] = [
  { id: "bridge", label: "Bridge" },
  { id: "capsule", label: "Capsule" },
  { id: "split-frame", label: "Split Frame" },
];

export const screenLayoutModeOptions: PreferenceOption<ScreenLayoutModeId>[] = [
  { id: "auto", label: "Auto" },
  { id: "portrait", label: "Portrait" },
  { id: "landscape", label: "Landscape" },
];

export const homeLayoutPresetOptions: PreferenceOption<HomeLayoutPresetId>[] = [
  { id: "showcase", label: "Showcase" },
  { id: "editorial", label: "Editorial" },
  { id: "dashboard", label: "Dashboard" },
  { id: "compact", label: "Compact" },
];

export const homeHeroPresetOptions: PreferenceOption<HomeHeroPresetId>[] = [
  { id: "profile-led", label: "Profile Led" },
  { id: "statement-led", label: "Statement Led" },
  { id: "visual-led", label: "Visual Led" },
];

export const homeVisualPresetOptions: PreferenceOption<HomeVisualPresetId>[] = [
  { id: "profile-matrix", label: "Profile Matrix" },
  { id: "competency-radar", label: "Competency Radar" },
  { id: "capability-map", label: "Capability Map" },
  { id: "impact-grid", label: "Impact Grid" },
];

export const homeProjectDisplayOptions: PreferenceOption<HomeProjectDisplayId>[] = [
  { id: "feature-cards", label: "Feature Cards" },
  { id: "dense-list", label: "Dense List" },
  { id: "spotlight", label: "Spotlight" },
];

export const homeWritingDisplayOptions: PreferenceOption<HomeWritingDisplayId>[] = [
  { id: "compact", label: "Compact" },
  { id: "stacked", label: "Stacked" },
  { id: "hidden", label: "Hidden" },
];

export const displayNameModeOptions: PreferenceOption<DisplayNameMode>[] = [
  { id: "placeholder", label: "Placeholder" },
  { id: "resume-candidate", label: "Resume candidate" },
  { id: "custom", label: "Custom" },
];

export const placeholderFamilyOptions: PreferenceOption<PlaceholderFamilyId>[] = [
  { id: "localized", label: "Localized" },
  { id: "masked", label: "Masked" },
  { id: "technical", label: "Technical" },
];

export const settingsSections: SettingsSectionDefinition[] = [
  {
    id: "mode",
    title: "Mode",
    summary: "Control the global view and edit state for the platform.",
  },
  {
    id: "appearance",
    title: "Appearance",
    summary: "Adjust theme, color mode, and darkness across the entire app.",
  },
  {
    id: "home",
    title: "Home",
    summary: "Edit homepage content and select layout presets with live previews.",
  },
  {
    id: "content",
    title: "Content",
    summary: "Manage Blog, Portfolio, and Showcase content sources with a clear split between template references and official public data.",
  },
  {
    id: "motion",
    title: "Motion",
    summary: "Configure timeline animation behavior independently from visual appearance.",
  },
];

export const cyberpunkAccentOptions: PreferenceOption<CyberpunkAccentSchemeId>[] = [
  { id: "cyan-magenta", label: "Cyan / Magenta" },
  { id: "violet-cyan", label: "Violet / Cyan" },
  { id: "signal-yellow", label: "Signal Yellow" },
  { id: "ice-red", label: "Ice / Red" },
  { id: "green-amber", label: "Green / Amber" },
  { id: "mono-blue", label: "Mono Blue" },
];

export const cyberpunkNavigationOptions: PreferenceOption<CyberpunkNavigationPresetId>[] = [
  { id: "baseline", label: "Baseline" },
  { id: "segmented", label: "Segmented HUD" },
  { id: "rail", label: "Compact Rail" },
  { id: "command-bar", label: "Command Bar" },
  { id: "glass-tabs", label: "Glass Tabs" },
];

export const cyberpunkButtonOptions: PreferenceOption<CyberpunkButtonPresetId>[] = [
  { id: "baseline", label: "Baseline" },
  { id: "pulse", label: "Pulse" },
  { id: "signal", label: "Signal" },
  { id: "outline-scan", label: "Outline Scan" },
  { id: "filled-terminal", label: "Filled Terminal" },
];

export const cyberpunkFieldOptions: PreferenceOption<CyberpunkFieldPresetId>[] = [
  { id: "frame", label: "Frame" },
  { id: "scanner", label: "Scanner" },
  { id: "socket", label: "Socket" },
  { id: "terminal", label: "Terminal" },
  { id: "underline", label: "Underline" },
];

export const cyberpunkToggleOptions: PreferenceOption<CyberpunkTogglePresetId>[] = [
  { id: "ring", label: "Ring" },
  { id: "halo", label: "Halo" },
  { id: "signal", label: "Signal" },
];

export const cyberpunkSliderOptions: PreferenceOption<CyberpunkSliderPresetId>[] = [
  { id: "line", label: "Line" },
  { id: "segmented", label: "Segmented" },
  { id: "bracket", label: "Bracket" },
];

export const cyberpunkAvatarOptions: PreferenceOption<CyberpunkAvatarPresetId>[] = [
  { id: "ring", label: "Ring" },
  { id: "hex", label: "Hex" },
  { id: "clipped", label: "Clipped" },
];

export const cyberpunkTagOptions: PreferenceOption<CyberpunkTagPresetId>[] = [
  { id: "pill", label: "Pill" },
  { id: "angular", label: "Angular" },
  { id: "alert", label: "Alert" },
];

export const cyberpunkProgressOptions: PreferenceOption<CyberpunkProgressPresetId>[] = [
  { id: "linear", label: "Linear" },
  { id: "segmented", label: "Segmented" },
  { id: "radial", label: "Radial" },
];

export const cyberpunkCardOptions: PreferenceOption<CyberpunkCardPresetId>[] = [
  { id: "glass", label: "Glass" },
  { id: "info", label: "Info" },
  { id: "profile", label: "Profile" },
  { id: "dense-panel", label: "Dense Panel" },
  { id: "hologram", label: "Hologram" },
];

export const cyberpunkTimelineOptions: PreferenceOption<CyberpunkTimelinePresetId>[] = [
  { id: "node-link", label: "Node Link" },
  { id: "checkpoint", label: "Checkpoint" },
  { id: "arrow-strip", label: "Arrow Strip" },
  { id: "signal-rail", label: "Signal Rail" },
  { id: "milestone-cards", label: "Milestone Cards" },
  { id: "terminal-log", label: "Terminal Log" },
  { id: "process-map", label: "Process Map" },
];

export const cyberpunkTimelineLayoutOptions: PreferenceOption<CyberpunkTimelineLayoutId>[] = [
  { id: "rail", label: "Rail" },
  { id: "alternating", label: "Alternating" },
  { id: "stacked", label: "Stacked" },
  { id: "compact-thread", label: "Compact Thread" },
];

export const cyberpunkTimelineDensityOptions: PreferenceOption<CyberpunkTimelineDensityId>[] = [
  { id: "compact", label: "Compact" },
  { id: "comfortable", label: "Comfortable" },
  { id: "spacious", label: "Spacious" },
];

export const cyberpunkTimelineMarkerOptions: PreferenceOption<CyberpunkTimelineMarkerId>[] = [
  { id: "node", label: "Node" },
  { id: "hex", label: "Hex" },
  { id: "diamond", label: "Diamond" },
  { id: "ring", label: "Ring" },
  { id: "bracket", label: "Bracket" },
  { id: "index", label: "Index" },
];

export const cyberpunkTimelineConnectorOptions: PreferenceOption<CyberpunkTimelineConnectorId>[] = [
  { id: "solid", label: "Solid" },
  { id: "segmented", label: "Segmented" },
  { id: "beam", label: "Beam" },
  { id: "dotted", label: "Dotted" },
  { id: "gradient", label: "Gradient" },
  { id: "circuit", label: "Circuit" },
];

export const cyberpunkTimelineMotionOptions: PreferenceOption<CyberpunkTimelineMotionId>[] = [
  { id: "still", label: "Still" },
  { id: "signal-sweep", label: "Signal Sweep" },
  { id: "node-pulse", label: "Node Pulse" },
  { id: "panel-reveal", label: "Panel Reveal" },
  { id: "scan-cascade", label: "Scan Cascade" },
  { id: "data-flow", label: "Data Flow" },
];

export const cyberpunkTimelineDetailsOptions: PreferenceOption<CyberpunkTimelineDetailsMode>[] = [
  { id: "expanded", label: "Expanded" },
  { id: "collapsible", label: "Collapsible" },
];

export const cyberpunkFeedbackOptions: PreferenceOption<CyberpunkFeedbackPresetId>[] = [
  { id: "banner", label: "Banner" },
  { id: "toast", label: "Toast" },
  { id: "alert", label: "Alert" },
];
