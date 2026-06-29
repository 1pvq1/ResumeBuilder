import type { CSSProperties } from "react";
import type {
  ResumeAvatarShape,
  ResumeAvatarSize,
  ResumeCardPadding,
  ResumeCardRadius,
  ResumeContentWidth,
  ResumeDesignSettings,
  ResumeSectionSpacing,
  ResumeTagDensity,
  ResumeTagShape,
  ResumeThemeChoice,
} from "../../content/types";

export const defaultResumeDesignSettings: ResumeDesignSettings = {
  themeId: "app",
  contentWidth: "standard",
  sectionSpacing: "normal",
  cardPadding: "normal",
  cardRadius: "medium",
  tagShape: "pill",
  tagDensity: "normal",
  avatarSize: "md",
  avatarShape: "ring",
};

export const resumeDesignSections = [
  { id: "layout", label: "Layout" },
  { id: "components", label: "Components" },
  { id: "actions", label: "Actions" },
] as const;

export const resumeContentWidthOptions: Array<{ id: ResumeContentWidth; label: string }> = [
  { id: "standard", label: "Standard" },
  { id: "wide", label: "Wide" },
];

export const resumeThemeOptions: Array<{ id: ResumeThemeChoice; label: string }> = [
  { id: "app", label: "Use App Theme" },
  { id: "minimal", label: "Minimal" },
  { id: "cyberpunk", label: "Cyberpunk" },
  { id: "fluent", label: "Fluent" },
  { id: "material", label: "Material" },
];

export const resumeSectionSpacingOptions: Array<{ id: ResumeSectionSpacing; label: string }> = [
  { id: "tight", label: "Tight" },
  { id: "normal", label: "Normal" },
  { id: "relaxed", label: "Relaxed" },
];

export const resumeCardPaddingOptions: Array<{ id: ResumeCardPadding; label: string }> = [
  { id: "tight", label: "Tight" },
  { id: "normal", label: "Normal" },
  { id: "roomy", label: "Roomy" },
];

export const resumeCardRadiusOptions: Array<{ id: ResumeCardRadius; label: string }> = [
  { id: "sharp", label: "Sharp" },
  { id: "medium", label: "Medium" },
  { id: "soft", label: "Soft" },
];

export const resumeTagShapeOptions: Array<{ id: ResumeTagShape; label: string }> = [
  { id: "pill", label: "Pill" },
  { id: "rounded", label: "Rounded" },
  { id: "angular", label: "Angular" },
];

export const resumeTagDensityOptions: Array<{ id: ResumeTagDensity; label: string }> = [
  { id: "compact", label: "Compact" },
  { id: "normal", label: "Normal" },
];

export const resumeAvatarSizeOptions: Array<{ id: ResumeAvatarSize; label: string }> = [
  { id: "sm", label: "Small" },
  { id: "md", label: "Medium" },
  { id: "lg", label: "Large" },
];

export const resumeAvatarShapeOptions: Array<{ id: ResumeAvatarShape; label: string }> = [
  { id: "ring", label: "Ring" },
  { id: "hex", label: "Hex" },
  { id: "clipped", label: "Clipped" },
];

export function normalizeResumeDesignSettings(candidate: unknown): ResumeDesignSettings {
  const value = candidate && typeof candidate === "object" ? (candidate as Partial<ResumeDesignSettings>) : {};

  return {
    themeId: normalizeThemeChoice(value.themeId),
    contentWidth: normalizeContentWidth(value.contentWidth),
    sectionSpacing: normalizeSectionSpacing(value.sectionSpacing),
    cardPadding: normalizeCardPadding(value.cardPadding),
    cardRadius: normalizeCardRadius(value.cardRadius),
    tagShape: normalizeTagShape(value.tagShape),
    tagDensity: normalizeTagDensity(value.tagDensity),
    avatarSize: normalizeAvatarSize(value.avatarSize),
    avatarShape: normalizeAvatarShape(value.avatarShape),
  };
}

export function getResumeDesignScopeProps(design: ResumeDesignSettings) {
  return {
    className: "pg-resume-design",
    "data-resume-theme": design.themeId,
    "data-avatar-shape": design.avatarShape,
    style: {
      "--resume-content-max-width": design.contentWidth === "wide" ? "84rem" : "72rem",
      "--resume-section-gap": design.sectionSpacing === "tight"
        ? "var(--space-4)"
        : design.sectionSpacing === "relaxed"
          ? "var(--space-6)"
          : "var(--space-5)",
      "--resume-card-padding": design.cardPadding === "tight"
        ? "var(--space-4)"
        : design.cardPadding === "roomy"
          ? "calc(var(--space-5) + 0.5rem)"
          : "var(--space-5)",
      "--resume-card-radius": design.cardRadius === "sharp"
        ? "14px"
        : design.cardRadius === "soft"
          ? "30px"
          : "24px",
      "--resume-tag-radius": design.tagShape === "angular"
        ? "12px"
        : design.tagShape === "rounded"
          ? "16px"
          : "999px",
      "--resume-tag-gap": design.tagDensity === "compact" ? "0.35rem" : "var(--space-2)",
      "--resume-tag-padding-block": design.tagDensity === "compact" ? "0.24rem" : "0.3rem",
      "--resume-tag-padding-inline": design.tagDensity === "compact" ? "0.62rem" : "0.75rem",
      "--resume-tag-font-size": design.tagDensity === "compact" ? "0.74rem" : "0.78rem",
      "--resume-avatar-size": design.avatarSize === "sm" ? "80px" : design.avatarSize === "lg" ? "112px" : "96px",
      "--resume-avatar-size-print": design.avatarSize === "sm" ? "72px" : design.avatarSize === "lg" ? "88px" : "80px",
    } as CSSProperties,
} as const;
}

function normalizeThemeChoice(value: unknown): ResumeThemeChoice {
  return value === "minimal" || value === "cyberpunk" || value === "fluent" || value === "material"
    ? value
    : defaultResumeDesignSettings.themeId;
}

function normalizeContentWidth(value: unknown): ResumeContentWidth {
  return value === "wide" ? value : defaultResumeDesignSettings.contentWidth;
}

function normalizeSectionSpacing(value: unknown): ResumeSectionSpacing {
  return value === "tight" || value === "relaxed" ? value : defaultResumeDesignSettings.sectionSpacing;
}

function normalizeCardPadding(value: unknown): ResumeCardPadding {
  return value === "tight" || value === "roomy" ? value : defaultResumeDesignSettings.cardPadding;
}

function normalizeCardRadius(value: unknown): ResumeCardRadius {
  return value === "sharp" || value === "soft" ? value : defaultResumeDesignSettings.cardRadius;
}

function normalizeTagShape(value: unknown): ResumeTagShape {
  return value === "rounded" || value === "angular" ? value : defaultResumeDesignSettings.tagShape;
}

function normalizeTagDensity(value: unknown): ResumeTagDensity {
  return value === "compact" ? value : defaultResumeDesignSettings.tagDensity;
}

function normalizeAvatarSize(value: unknown): ResumeAvatarSize {
  return value === "sm" || value === "lg" ? value : defaultResumeDesignSettings.avatarSize;
}

function normalizeAvatarShape(value: unknown): ResumeAvatarShape {
  return value === "hex" || value === "clipped" ? value : defaultResumeDesignSettings.avatarShape;
}
