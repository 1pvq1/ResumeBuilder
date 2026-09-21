import type { IAbout, ICertificate, IEducation, IExperience, IFooter, IProject, ISkillGroup } from "../resume.types";
import type { ThemeId } from "../platform/module";

export type ResumeTemplateId = "general" | "security" | "dev" | "android" | "ios" | "applications" | "systems" | "pentest";
export type ResumeProfileId = ResumeTemplateId;
export type ResumeTemplateCategoryId = "broad" | "mobile" | "applications" | "systems" | "security";
export type ResumeDocumentId = string;
export type ResumeDocumentStatus = "draft";
export type ResumeLocale = "en" | "zh";
export type ResumeTranslationSection = "overview" | "about" | "skills" | "projects" | "experience" | "education" | "certificates" | "footer";
export type ResumeSectionId = "about" | "skills" | "projects" | "experience" | "education" | "certificates";
export type ResumeCollectionSectionId = Exclude<ResumeSectionId, "about">;
export type ResumeTemplateViewMode = "grid" | "list";
export type ResumeThemeChoice = ThemeId | "app";
export type ResumeContentWidth = "standard" | "wide";
export type ResumeSectionSpacing = "tight" | "normal" | "relaxed";
export type ResumeCardPadding = "tight" | "normal" | "roomy";
export type ResumeCardRadius = "sharp" | "medium" | "soft";
export type ResumeIconProvider = "local" | "lucide" | "material";
export type ResumeTagIconProvider = ResumeIconProvider | "brand";
export type ResumeTagShape = "pill" | "rounded" | "angular";
export type ResumeTagDensity = "compact" | "normal";
export type ResumeTagDisplayMode = "text" | "icon" | "icon-text";
export type ResumeAvatarSize = "sm" | "md" | "lg";
export type ResumeAvatarShape = "ring" | "hex" | "clipped";
export type ResumeCertificateImageSize = "compact" | "standard" | "large";
export type ResumeCertificateImageSpacing = "tight" | "normal" | "relaxed";
export type ResumeCertificateImageFit = "contain" | "cover";
export type ResumeCertificateImageAspect = "natural" | "landscape" | "document";
export type ResumeSectionContentLayout = "vertical" | "horizontal" | "grid" | "adaptive" | "timeline";
export type ResumeSectionContentLayouts = Partial<Record<ResumeCollectionSectionId, ResumeSectionContentLayout>>;

export interface ResumeTemplateCategory { id: ResumeTemplateCategoryId; label: string; }
export interface ResumeTemplateFilter { categoryId?: ResumeTemplateCategoryId; tag?: string; query?: string; }

export interface ResumeProfile {
  id: ResumeProfileId;
  legacyId: string;
  aliases: string[];
  label: string;
  shortLabel: string;
  professionalFocus: string;
  categoryId: ResumeTemplateCategoryId;
  categoryLabel: string;
  tags: string[];
  featured: boolean;
  sortOrder: number;
  recommendedTheme: ThemeId;
  printTitle: string;
  about: IAbout;
  skills: ISkillGroup[];
  certificates: ICertificate[];
  projects: IProject[];
  experience: IExperience[];
  education: IEducation[];
  footer: IFooter;
}

export type ResumeSectionVisibility = Record<ResumeSectionId, boolean>;
export interface ResumeSectionAppearanceOverride { iconProvider?: ResumeIconProvider; tagDisplayMode?: ResumeTagDisplayMode; tagIconProvider?: ResumeTagIconProvider; }
export type ResumeSectionAppearanceOverrides = Partial<Record<ResumeSectionId, ResumeSectionAppearanceOverride>>;

export interface CertificateMediaSettings {
  size: ResumeCertificateImageSize;
  spacing: ResumeCertificateImageSpacing;
  fit: ResumeCertificateImageFit;
  aspect: ResumeCertificateImageAspect;
}

export interface ResumeDesignSettings {
  themeId: ResumeThemeChoice;
  contentWidth: ResumeContentWidth;
  sectionSpacing: ResumeSectionSpacing;
  cardPadding: ResumeCardPadding;
  cardRadius: ResumeCardRadius;
  iconProvider: ResumeIconProvider;
  tagShape: ResumeTagShape;
  tagDensity: ResumeTagDensity;
  tagDisplayMode: ResumeTagDisplayMode;
  tagIconProvider: ResumeTagIconProvider;
  avatarSize: ResumeAvatarSize;
  avatarShape: ResumeAvatarShape;
  certificateMedia: CertificateMediaSettings;
  sectionAppearanceOverrides: ResumeSectionAppearanceOverrides;
  sectionContentLayouts: ResumeSectionContentLayouts;
}

export interface ResumeDocumentMeta { id: ResumeDocumentId; title: string; sourceTemplateId: ResumeTemplateId | null; createdAt: string; updatedAt: string; status: ResumeDocumentStatus; locale: ResumeLocale; translationGroupId: string; }
export interface ResumeDocument extends ResumeDocumentMeta { translationBaseline: Partial<Record<ResumeTranslationSection, string>>; targetRole: string; sectionVisibility: ResumeSectionVisibility; design: ResumeDesignSettings; about: IAbout; skills: ISkillGroup[]; certificates: ICertificate[]; projects: IProject[]; experience: IExperience[]; education: IEducation[]; footer: IFooter; }
export interface ResumeDocumentSummary extends ResumeDocumentMeta { aboutName: string; targetRole: string; }
