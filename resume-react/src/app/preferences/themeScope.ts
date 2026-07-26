import type { CSSProperties } from "react";
import { getThemeBrightness } from "./storage";
import type { AppPreferences, CyberpunkPreferences } from "./types";

type ThemeScopeDataKey =
  | "data-theme"
  | "data-mode"
  | "data-app-mode"
  | "data-ui-density"
  | "data-ui-surface"
  | "data-ui-corners"
  | "data-ui-elevation"
  | "data-ui-interaction"
  | "data-ui-motion"
  | "data-ui-transition"
  | "data-ui-feedback-motion"
  | "data-ui-featured-nav-pair"
  | "data-ui-layout"
  | "data-home-layout"
  | "data-home-hero"
  | "data-home-visual"
  | "data-home-projects"
  | "data-home-writing"
  | "data-cp-accent"
  | "data-cp-navigation"
  | "data-cp-button"
  | "data-cp-field"
  | "data-cp-toggle"
  | "data-cp-slider"
  | "data-cp-avatar"
  | "data-cp-tag"
  | "data-cp-progress"
  | "data-cp-card"
  | "data-cp-timeline"
  | "data-cp-timeline-layout"
  | "data-cp-timeline-density"
  | "data-cp-timeline-marker"
  | "data-cp-timeline-connector"
  | "data-cp-timeline-motion"
  | "data-cp-timeline-details"
  | "data-cp-feedback";

type CyberpunkScopeDataKey = Extract<ThemeScopeDataKey, `data-cp-${string}`>;

export type ThemeScopeProps = { style: CSSProperties } & Record<ThemeScopeDataKey, string>;

export function getCyberpunkScopeAttributes(
  preferences: CyberpunkPreferences,
): Record<CyberpunkScopeDataKey, string> {
  return {
    "data-cp-accent": preferences.accentSchemeId,
    "data-cp-navigation": preferences.navigationPresetId,
    "data-cp-button": preferences.buttonPresetId,
    "data-cp-field": preferences.fieldPresetId,
    "data-cp-toggle": preferences.togglePresetId,
    "data-cp-slider": preferences.sliderPresetId,
    "data-cp-avatar": preferences.avatarPresetId,
    "data-cp-tag": preferences.tagPresetId,
    "data-cp-progress": preferences.progressPresetId,
    "data-cp-card": preferences.cardPresetId,
    "data-cp-timeline": preferences.timelinePresetId,
    "data-cp-timeline-layout": preferences.timelineLayoutId,
    "data-cp-timeline-density": preferences.timelineDensityId,
    "data-cp-timeline-marker": preferences.timelineMarkerId,
    "data-cp-timeline-connector": preferences.timelineConnectorId,
    "data-cp-timeline-motion": preferences.timelineMotionId,
    "data-cp-timeline-details": preferences.timelineDetailsMode,
    "data-cp-feedback": preferences.feedbackPresetId,
  };
}

export function getThemeScopeProps(preferences: AppPreferences): ThemeScopeProps {
  return {
    "data-theme": preferences.themeId,
    "data-mode": preferences.mode,
    "data-app-mode": preferences.appMode,
    "data-ui-density": preferences.appearanceDensity,
    "data-ui-surface": preferences.surfaceStyle,
    "data-ui-corners": preferences.cornerStyle,
    "data-ui-elevation": preferences.elevationStyle,
    "data-ui-interaction": preferences.interactionStyle,
    "data-ui-motion": preferences.motionProfile,
    "data-ui-transition": preferences.transitionStyle,
    "data-ui-feedback-motion": preferences.feedbackMotion,
    "data-ui-featured-nav-pair": preferences.featuredNavPairStyle,
    "data-ui-layout": preferences.screenLayoutMode,
    "data-home-layout": preferences.home.layoutPresetId,
    "data-home-hero": preferences.home.heroPresetId,
    "data-home-visual": preferences.home.visualPresetId,
    "data-home-projects": preferences.home.projectDisplayId,
    "data-home-writing": preferences.home.writingDisplayId,
    ...getCyberpunkScopeAttributes(preferences.cyberpunk),
    style: {
      "--theme-darkness": String(preferences.darkness),
      "--theme-brightness": getThemeBrightness(preferences.mode, preferences.darkness),
    } as CSSProperties,
  };
}
