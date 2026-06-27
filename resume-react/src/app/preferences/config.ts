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
  PreferenceOption,
  SettingsSectionDefinition,
} from "./types";

export const themeOptions: Array<{ id: ThemeId; label: string }> = [
  { id: "minimal", label: "Minimal" },
  { id: "cyberpunk", label: "Cyberpunk" },
  { id: "fluent", label: "Fluent" },
  { id: "material", label: "Material" },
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
    id: "content",
    title: "Content",
    summary: "Configure author-managed Blog content sources.",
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
];

export const cyberpunkNavigationOptions: PreferenceOption<CyberpunkNavigationPresetId>[] = [
  { id: "baseline", label: "Baseline" },
  { id: "segmented", label: "Segmented HUD" },
  { id: "rail", label: "Compact Rail" },
];

export const cyberpunkButtonOptions: PreferenceOption<CyberpunkButtonPresetId>[] = [
  { id: "baseline", label: "Baseline" },
  { id: "pulse", label: "Pulse" },
  { id: "signal", label: "Signal" },
];

export const cyberpunkFieldOptions: PreferenceOption<CyberpunkFieldPresetId>[] = [
  { id: "frame", label: "Frame" },
  { id: "scanner", label: "Scanner" },
  { id: "socket", label: "Socket" },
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
];

export const cyberpunkTimelineOptions: PreferenceOption<CyberpunkTimelinePresetId>[] = [
  { id: "node-link", label: "Node Link" },
  { id: "checkpoint", label: "Checkpoint" },
  { id: "arrow-strip", label: "Arrow Strip" },
  { id: "signal-rail", label: "Signal Rail" },
];

export const cyberpunkTimelineLayoutOptions: PreferenceOption<CyberpunkTimelineLayoutId>[] = [
  { id: "rail", label: "Rail" },
  { id: "alternating", label: "Alternating" },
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
];

export const cyberpunkTimelineConnectorOptions: PreferenceOption<CyberpunkTimelineConnectorId>[] = [
  { id: "solid", label: "Solid" },
  { id: "segmented", label: "Segmented" },
  { id: "beam", label: "Beam" },
];

export const cyberpunkTimelineMotionOptions: PreferenceOption<CyberpunkTimelineMotionId>[] = [
  { id: "still", label: "Still" },
  { id: "signal-sweep", label: "Signal Sweep" },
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
