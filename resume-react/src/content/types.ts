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
export type ResumeProfileId = "general" | "security" | "dev";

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
