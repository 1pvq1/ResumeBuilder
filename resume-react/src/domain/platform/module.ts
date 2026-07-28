export type ThemeId = "minimal" | "cyberpunk" | "fluent" | "material";
export type ColorMode = "light" | "dark";
export type AppMode = "view" | "edit";
export type ModuleId = "home" | "resume" | "blog" | "portfolio" | "showcase";
export type ContentOrigin = "template" | "official";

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
