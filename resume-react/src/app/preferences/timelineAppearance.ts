import type { CyberpunkPreferences, TimelineAppearance, TimelineModuleId } from "./types";

export function getGlobalTimelineAppearance(preferences: CyberpunkPreferences): TimelineAppearance {
  return {
    presetId: preferences.timelinePresetId,
    layoutId: preferences.timelineLayoutId,
    densityId: preferences.timelineDensityId,
    markerId: preferences.timelineMarkerId,
    connectorId: preferences.timelineConnectorId,
    motionId: preferences.timelineMotionId,
    detailsMode: preferences.timelineDetailsMode,
  };
}

export function resolveTimelineAppearance(preferences: CyberpunkPreferences, moduleId: TimelineModuleId): TimelineAppearance {
  return { ...getGlobalTimelineAppearance(preferences), ...preferences.timelineOverrides[moduleId] };
}

export function setTimelineAppearanceValue<K extends keyof TimelineAppearance>(
  preferences: CyberpunkPreferences,
  target: "global" | TimelineModuleId,
  key: K,
  value: TimelineAppearance[K],
): CyberpunkPreferences {
  if (target === "global") {
    return {
      ...preferences,
      [timelinePreferenceKey(key)]: value,
    } as CyberpunkPreferences;
  }

  return {
    ...preferences,
    timelineOverrides: {
      ...preferences.timelineOverrides,
      [target]: { ...preferences.timelineOverrides[target], [key]: value },
    },
  };
}

export function resetTimelineAppearanceOverride(preferences: CyberpunkPreferences, moduleId: TimelineModuleId): CyberpunkPreferences {
  const remainingOverrides = { ...preferences.timelineOverrides };
  delete remainingOverrides[moduleId];
  return { ...preferences, timelineOverrides: remainingOverrides };
}

function timelinePreferenceKey(key: keyof TimelineAppearance) {
  return ({
    presetId: "timelinePresetId",
    layoutId: "timelineLayoutId",
    densityId: "timelineDensityId",
    markerId: "timelineMarkerId",
    connectorId: "timelineConnectorId",
    motionId: "timelineMotionId",
    detailsMode: "timelineDetailsMode",
  } as const)[key];
}
