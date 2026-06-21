import type {
  IAbout,
  ICertificate,
  IEducation,
  IExperience,
  IFooter,
  IProject,
  ISkillGroup,
} from "../domain/resume.types";
import type { IBlogPost } from "../domain/blog.types";
import type { IPortfolioItem } from "../domain/portfolio.types";

export type ThemeId = "minimal" | "cyberpunk" | "fluent" | "material";
export type ColorMode = "light" | "dark";
export type AppMode = "view" | "edit";
export type ResumeTemplateId = "general" | "security" | "dev";
export type ResumeProfileId = ResumeTemplateId;
export type ResumeDocumentId = string;
export type ResumeDocumentStatus = "draft";
export type ResumeSectionId = "about" | "skills" | "projects" | "experience" | "education" | "certificates";

export interface SiteLink {
  label: string;
  href: string;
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

export interface BlogPostMeta
  extends Pick<IBlogPost, "id" | "title" | "summary" | "date" | "tags" | "readingTime" | "coverImage"> {
  slug: string;
}

export interface BlogPostDocument extends IBlogPost {
  slug: string;
}

export interface PortfolioProject extends IPortfolioItem {
  slug: string;
  featured?: boolean;
}
