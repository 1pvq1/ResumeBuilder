import type {
  IAbout,
  ICertificate,
  IEducation,
  IExperience,
  IFooter,
  IProject,
  ISkillGroup,
} from "../domain/resume.types";
import type { IPortfolioItem } from "../domain/portfolio.types";

export type ThemeId = "minimal" | "cyberpunk" | "fluent" | "material";
export type ColorMode = "light" | "dark";
export type AppMode = "view" | "edit";
export type ResumeTemplateId =
  | "general"
  | "security"
  | "dev"
  | "android"
  | "ios"
  | "applications"
  | "systems"
  | "pentest";
export type ResumeProfileId = ResumeTemplateId;
export type ContentOrigin = "template" | "official";
export type ResumeTemplateCategoryId = "broad" | "mobile" | "applications" | "systems" | "security";
export type ResumeDocumentId = string;
export type ResumeDocumentStatus = "draft";
export type ResumeSectionId = "about" | "skills" | "projects" | "experience" | "education" | "certificates";
export type ResumeTemplateViewMode = "grid" | "list";
export type ResumeThemeChoice = ThemeId | "app";
export type ResumeContentWidth = "standard" | "wide";
export type ResumeSectionSpacing = "tight" | "normal" | "relaxed";
export type ResumeCardPadding = "tight" | "normal" | "roomy";
export type ResumeCardRadius = "sharp" | "medium" | "soft";
export type ResumeTagShape = "pill" | "rounded" | "angular";
export type ResumeTagDensity = "compact" | "normal";
export type ResumeAvatarSize = "sm" | "md" | "lg";
export type ResumeAvatarShape = "ring" | "hex" | "clipped";

export interface SiteLink {
  label: string;
  href: string;
}

export interface ResumeTemplateCategory {
  id: ResumeTemplateCategoryId;
  label: string;
}

export interface ResumeTemplateFilter {
  categoryId?: ResumeTemplateCategoryId;
  tag?: string;
  query?: string;
}

export interface SiteProfile {
  name: string;
  tagline: string;
  introduction: string;
  avatar: string;
  email: string;
  github: string;
  phone: string;
  location: string;
  links: SiteLink[];
}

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

export interface ResumeDesignSettings {
  themeId: ResumeThemeChoice;
  contentWidth: ResumeContentWidth;
  sectionSpacing: ResumeSectionSpacing;
  cardPadding: ResumeCardPadding;
  cardRadius: ResumeCardRadius;
  tagShape: ResumeTagShape;
  tagDensity: ResumeTagDensity;
  avatarSize: ResumeAvatarSize;
  avatarShape: ResumeAvatarShape;
}

export interface ResumeDocumentMeta {
  id: ResumeDocumentId;
  title: string;
  sourceTemplateId: ResumeTemplateId | null;
  createdAt: string;
  updatedAt: string;
  status: ResumeDocumentStatus;
}

export interface ResumeDocument extends ResumeDocumentMeta {
  targetRole: string;
  sectionVisibility: ResumeSectionVisibility;
  design: ResumeDesignSettings;
  about: IAbout;
  skills: ISkillGroup[];
  certificates: ICertificate[];
  projects: IProject[];
  experience: IExperience[];
  education: IEducation[];
  footer: IFooter;
}

export interface ResumeDocumentSummary extends ResumeDocumentMeta {
  aboutName: string;
  targetRole: string;
}

export interface PortfolioProject extends IPortfolioItem {
  origin: ContentOrigin;
  slug: string;
  featured?: boolean;
  heroImage?: string;
  gallery?: string[];
  relatedPostSlugs?: string[];
  recommendedResumeProfileIds?: ResumeProfileId[];
}

export interface ShowcaseStory {
  origin: ContentOrigin;
  id: string;
  collectionId: string;
  projectSlug: string;
  title: string;
  eyebrow: string;
  hook: string;
  coverImage: string;
  gallery: string[];
  angle: string;
  highlightPoints: string[];
  ctaLabel: string;
  sortOrder: number;
}

export interface ShowcaseCollection {
  origin: ContentOrigin;
  id: string;
  slug: string;
  title: string;
  summary: string;
  coverImage: string;
  storyIds: string[];
  featured: boolean;
}
