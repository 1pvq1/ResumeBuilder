// src/domain/resume.types.ts

export type ResumeEnglishNameStyle = "international" | "north-america" | "east-asia" | "hong-kong";

export interface IAbout {
  name: string;
  englishGivenName: string;
  englishMiddleName: string;
  englishFamilyName: string;
  englishPreferredName: string;
  englishNameStyle: ResumeEnglishNameStyle;
  title: string;
  description: string;
  expertise?: string[];
  email: string;
  github: string;
  phone: string;
  avatar: string;
}

export interface ISkillItem {
  title: string;
  list: string[];
  description?: string[];
}

export interface ISkillGroup {
  group: string;
  items: ISkillItem[];
}

export interface ICertificate {
  name: string;
  org?: string;
  time?: string;
  img?: string;
  id?: string;
}

export interface IProject {
  title: string;
  time: string;
  tech: string;
  repoUrl?: string;
  summary: string;
  contribution: string[];
}

export interface IExperience {
  company: string;
  role: string;
  time: string;
  summary: string;
  details: string[];
}

export interface IEducation {
  school: string;
  major: string;
  degree: string;
  time: string;
  details: string[];
}

export interface IFooter {
  description: string;
}

export interface IResume {
  id: string; // "dev", "security", "general", etc.
  name: string; // Friendly name
  about: IAbout;
  skills: ISkillGroup[];
  certificates: ICertificate[];
  projects: IProject[];
  experience: IExperience[];
  education: IEducation[];
  footer: IFooter;
}
