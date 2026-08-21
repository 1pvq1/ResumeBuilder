import type { CSSProperties } from "react";
import type {
  ResumeAvatarShape,
  ResumeAvatarSize,
  ResumeCardPadding,
  ResumeCardRadius,
  CertificateMediaSettings,
  ResumeCertificateImageAspect,
  ResumeCertificateImageFit,
  ResumeCertificateImageSize,
  ResumeCertificateImageSpacing,
  ResumeContentWidth,
  ResumeDesignSettings,
  ResumeIconProvider,
  ResumeSectionAppearanceOverride,
  ResumeSectionAppearanceOverrides,
  ResumeCollectionSectionId,
  ResumeSectionContentLayout,
  ResumeSectionContentLayouts,
  ResumeSectionSpacing,
  ResumeSectionId,
  ResumeTagDisplayMode,
  ResumeTagIconProvider,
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
  iconProvider: "local",
  tagShape: "pill",
  tagDensity: "normal",
  tagDisplayMode: "text",
  tagIconProvider: "local",
  avatarSize: "md",
  avatarShape: "ring",
  certificateMedia: {
    size: "standard",
    spacing: "normal",
    fit: "contain",
    aspect: "natural",
  },
  sectionAppearanceOverrides: {},
  sectionContentLayouts: {},
};

export function createDefaultResumeDocumentDesignSettings(): ResumeDesignSettings {
  return {
    ...defaultResumeDesignSettings,
    sectionAppearanceOverrides: {
      about: {
        tagDisplayMode: "icon",
        tagIconProvider: "brand",
      },
    },
  };
}

export const resumeDesignSections = [
  { id: "layout", label: "Layout" },
  { id: "content-layouts", label: "Content Layouts" },
  { id: "components", label: "Components" },
  { id: "icons", label: "Icons" },
  { id: "tags", label: "Tags" },
  { id: "section-overrides", label: "Section Overrides" },
  { id: "actions", label: "Actions" },
] as const;

export const resumeCollectionSectionIds = ["skills", "projects", "experience", "education", "certificates"] as const satisfies readonly ResumeCollectionSectionId[];

export const defaultResumeSectionContentLayouts: Record<ResumeCollectionSectionId, ResumeSectionContentLayout> = {
  skills: "horizontal",
  projects: "vertical",
  experience: "timeline",
  education: "vertical",
  certificates: "vertical",
};

export const resumeSectionContentLayoutOptions: Array<{ id: Exclude<ResumeSectionContentLayout, "timeline">; label: string }> = [
  { id: "vertical", label: "Vertical" },
  { id: "horizontal", label: "Horizontal" },
  { id: "grid", label: "Grid" },
  { id: "adaptive", label: "Adaptive" },
];

export const resumeExperienceContentLayoutOptions: Array<{ id: ResumeSectionContentLayout; label: string }> = [
  ...resumeSectionContentLayoutOptions,
  { id: "timeline", label: "Timeline" },
];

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

export const resumeIconProviderOptions: Array<{ id: ResumeIconProvider; label: string }> = [
  { id: "local", label: "Local" },
  { id: "lucide", label: "Lucide" },
  { id: "material", label: "Material" },
];

export const resumeTagIconProviderOptions: Array<{ id: ResumeTagIconProvider; label: string }> = [
  { id: "brand", label: "Brand Logos" },
  ...resumeIconProviderOptions,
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

export const resumeTagDisplayModeOptions: Array<{ id: ResumeTagDisplayMode; label: string }> = [
  { id: "text", label: "Text" },
  { id: "icon", label: "Icon" },
  { id: "icon-text", label: "Icon + Text" },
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

export const resumeCertificateImageSizeOptions: Array<{ id: ResumeCertificateImageSize; label: string }> = [
  { id: "compact", label: "Compact" },
  { id: "standard", label: "Standard" },
  { id: "large", label: "Large" },
];

export const resumeCertificateImageSpacingOptions: Array<{ id: ResumeCertificateImageSpacing; label: string }> = [
  { id: "tight", label: "Tight" },
  { id: "normal", label: "Normal" },
  { id: "relaxed", label: "Relaxed" },
];

export const resumeCertificateImageFitOptions: Array<{ id: ResumeCertificateImageFit; label: string }> = [
  { id: "contain", label: "Contain" },
  { id: "cover", label: "Cover" },
];

export const resumeCertificateImageAspectOptions: Array<{ id: ResumeCertificateImageAspect; label: string }> = [
  { id: "natural", label: "Natural" },
  { id: "landscape", label: "Landscape" },
  { id: "document", label: "Document" },
];

export function normalizeResumeDesignSettings(candidate: unknown): ResumeDesignSettings {
  const value = candidate && typeof candidate === "object" ? (candidate as Partial<ResumeDesignSettings>) : {};

  return {
    themeId: normalizeThemeChoice(value.themeId),
    contentWidth: normalizeContentWidth(value.contentWidth),
    sectionSpacing: normalizeSectionSpacing(value.sectionSpacing),
    cardPadding: normalizeCardPadding(value.cardPadding),
    cardRadius: normalizeCardRadius(value.cardRadius),
    iconProvider: normalizeIconProvider(value.iconProvider),
    tagShape: normalizeTagShape(value.tagShape),
    tagDensity: normalizeTagDensity(value.tagDensity),
    tagDisplayMode: normalizeTagDisplayMode(value.tagDisplayMode),
    tagIconProvider: normalizeTagIconProvider(value.tagIconProvider),
    avatarSize: normalizeAvatarSize(value.avatarSize),
    avatarShape: normalizeAvatarShape(value.avatarShape),
    certificateMedia: normalizeCertificateMediaSettings(value.certificateMedia),
    sectionAppearanceOverrides: normalizeSectionAppearanceOverrides(value.sectionAppearanceOverrides),
    sectionContentLayouts: normalizeSectionContentLayouts(value.sectionContentLayouts),
  };
}

export function resolveResumeSectionAppearance(design: ResumeDesignSettings, sectionId: ResumeSectionId) {
  const override = design.sectionAppearanceOverrides[sectionId] ?? {};

  return {
    iconProvider: override.iconProvider ?? design.iconProvider,
    tagDisplayMode: override.tagDisplayMode ?? design.tagDisplayMode,
    tagIconProvider: override.tagIconProvider ?? design.tagIconProvider,
  };
}

export function resolveResumeSectionContentLayout(
  design: ResumeDesignSettings,
  sectionId: ResumeCollectionSectionId,
): ResumeSectionContentLayout {
  return design.sectionContentLayouts[sectionId] ?? defaultResumeSectionContentLayouts[sectionId];
}

export function getResumeDesignScopeProps(design: ResumeDesignSettings) {
  return {
    className: "pg-resume-design",
    "data-resume-theme": design.themeId,
    "data-avatar-shape": design.avatarShape,
    "data-certificate-image-aspect": design.certificateMedia.aspect,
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
      "--resume-icon-scale": design.iconProvider === "material" ? "0.98" : design.iconProvider === "lucide" ? "0.94" : "1",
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
      "--resume-certificate-image-max-height": design.certificateMedia.size === "compact"
        ? "10rem"
        : design.certificateMedia.size === "large"
          ? "22rem"
          : "16rem",
      "--resume-certificate-media-gap": design.certificateMedia.spacing === "tight"
        ? "var(--space-2)"
        : design.certificateMedia.spacing === "relaxed"
          ? "var(--space-5)"
          : "var(--space-3)",
      "--resume-certificate-image-fit": design.certificateMedia.fit,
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

function normalizeIconProvider(value: unknown): ResumeIconProvider {
  return value === "lucide" || value === "material" ? value : defaultResumeDesignSettings.iconProvider;
}

function normalizeTagIconProvider(value: unknown): ResumeTagIconProvider {
  return value === "brand" || value === "lucide" || value === "material"
    ? value
    : defaultResumeDesignSettings.tagIconProvider;
}

function normalizeTagShape(value: unknown): ResumeTagShape {
  return value === "rounded" || value === "angular" ? value : defaultResumeDesignSettings.tagShape;
}

function normalizeTagDensity(value: unknown): ResumeTagDensity {
  return value === "compact" ? value : defaultResumeDesignSettings.tagDensity;
}

function normalizeTagDisplayMode(value: unknown): ResumeTagDisplayMode {
  return value === "icon" || value === "icon-text" ? value : defaultResumeDesignSettings.tagDisplayMode;
}

function normalizeAvatarSize(value: unknown): ResumeAvatarSize {
  return value === "sm" || value === "lg" ? value : defaultResumeDesignSettings.avatarSize;
}

function normalizeAvatarShape(value: unknown): ResumeAvatarShape {
  return value === "hex" || value === "clipped" ? value : defaultResumeDesignSettings.avatarShape;
}

function normalizeCertificateMediaSettings(value: unknown): CertificateMediaSettings {
  const candidate = value && typeof value === "object" ? (value as Partial<CertificateMediaSettings>) : {};

  return {
    size: candidate.size === "compact" || candidate.size === "large" ? candidate.size : defaultResumeDesignSettings.certificateMedia.size,
    spacing: candidate.spacing === "tight" || candidate.spacing === "relaxed" ? candidate.spacing : defaultResumeDesignSettings.certificateMedia.spacing,
    fit: candidate.fit === "cover" ? candidate.fit : defaultResumeDesignSettings.certificateMedia.fit,
    aspect: candidate.aspect === "landscape" || candidate.aspect === "document" ? candidate.aspect : defaultResumeDesignSettings.certificateMedia.aspect,
  };
}

function normalizeSectionAppearanceOverrides(value: unknown): ResumeSectionAppearanceOverrides {
  if (!value || typeof value !== "object") {
    return {};
  }

  const candidate = value as Partial<Record<ResumeSectionId, unknown>>;
  const overrides: ResumeSectionAppearanceOverrides = {};

  (["about", "skills", "projects", "experience", "education", "certificates"] as const).forEach((sectionId) => {
    const normalized = normalizeSectionAppearanceOverride(candidate[sectionId]);

    if (normalized) {
      overrides[sectionId] = normalized;
    }
  });

  return overrides;
}

function normalizeSectionContentLayouts(value: unknown): ResumeSectionContentLayouts {
  if (!value || typeof value !== "object") {
    return {};
  }

  const candidate = value as Partial<Record<ResumeCollectionSectionId, unknown>>;
  const layouts: ResumeSectionContentLayouts = {};

  resumeCollectionSectionIds.forEach((sectionId) => {
    const layout = normalizeSectionContentLayout(candidate[sectionId], sectionId);

    if (layout) {
      layouts[sectionId] = layout;
    }
  });

  return layouts;
}

function normalizeSectionContentLayout(
  value: unknown,
  sectionId: ResumeCollectionSectionId,
): ResumeSectionContentLayout | null {
  if (value === "vertical" || value === "horizontal" || value === "grid" || value === "adaptive") {
    return value;
  }

  return value === "timeline" && sectionId === "experience" ? value : null;
}

function normalizeSectionAppearanceOverride(value: unknown): ResumeSectionAppearanceOverride | null {
  if (!value || typeof value !== "object") {
    return null;
  }

  const candidate = value as Partial<ResumeSectionAppearanceOverride>;
  const normalized: ResumeSectionAppearanceOverride = {};

  if (candidate.iconProvider === "local" || candidate.iconProvider === "lucide" || candidate.iconProvider === "material") {
    normalized.iconProvider = candidate.iconProvider;
  }

  if (candidate.tagDisplayMode === "text" || candidate.tagDisplayMode === "icon" || candidate.tagDisplayMode === "icon-text") {
    normalized.tagDisplayMode = candidate.tagDisplayMode;
  }

  if (candidate.tagIconProvider === "brand" || candidate.tagIconProvider === "local" || candidate.tagIconProvider === "lucide" || candidate.tagIconProvider === "material") {
    normalized.tagIconProvider = candidate.tagIconProvider;
  }

  return Object.keys(normalized).length ? normalized : null;
}
