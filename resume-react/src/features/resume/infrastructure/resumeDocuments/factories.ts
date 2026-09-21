import { getResumeProfile } from "../../../../content/resumes";
import type {
  ResumeDocument,
  ResumeProfileId,
  ResumeSectionId,
  ResumeSectionVisibility,
  ResumeTemplateId,
} from "../../../../content/types";
import type {
  IAbout,
  ICertificate,
  IEducation,
  IExperience,
  IFooter,
  IProject,
  ISkillGroup,
} from "../../../../domain/resume.types";
import { createDefaultResumeDocumentDesignSettings } from "../../resumeDesign";
import { deriveResumeExpertiseFromSkills } from "../../resumeExpertise";
import { normalizeResumeDocument } from "./normalize";

const resumeSectionIds: ResumeSectionId[] = [
  "about",
  "skills",
  "projects",
  "experience",
  "education",
  "certificates",
];

const fallbackProfile = getResumeProfile("general");
export const fallbackAvatar = fallbackProfile?.about.avatar ?? "";

export function createResumeDocumentId() {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }

  return `resume-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}

export function createDefaultSectionVisibility(): ResumeSectionVisibility {
  return resumeSectionIds.reduce<ResumeSectionVisibility>((visibility, sectionId) => {
    visibility[sectionId] = true;
    return visibility;
  }, {} as ResumeSectionVisibility);
}

export function createBlankResumeDocument(title = "Untitled Resume"): ResumeDocument {
  const now = new Date().toISOString();
  const id = createResumeDocumentId();

  return {
    id,
    locale: "en",
    translationGroupId: id,
    translationBaseline: {},
    title,
    sourceTemplateId: null,
    createdAt: now,
    updatedAt: now,
    status: "draft",
    targetRole: "",
    sectionVisibility: createDefaultSectionVisibility(),
    design: createDefaultResumeDocumentDesignSettings(),
    about: {
      name: "",
      englishGivenName: "",
      englishMiddleName: "",
      englishFamilyName: "",
      englishPreferredName: "",
      englishNameStyle: "international",
      title: "",
      description: "",
      expertise: [],
      email: "",
      github: "",
      phone: "",
      avatar: fallbackAvatar,
    },
    skills: [],
    certificates: [],
    projects: [],
    experience: [],
    education: [],
    footer: {
      description: "",
    },
  };
}

export function createResumeDocumentFromTemplate(templateId: ResumeTemplateId, title?: string): ResumeDocument {
  const profile = getResumeProfile(templateId);

  if (!profile) {
    return createBlankResumeDocument(title);
  }

  const now = new Date().toISOString();

  return normalizeResumeDocument({
    id: createResumeDocumentId(),
    locale: "en",
    translationBaseline: {},
    title: title ?? `${profile.label} Copy`,
    sourceTemplateId: profile.id,
    createdAt: now,
    updatedAt: now,
    status: "draft",
    targetRole: profile.professionalFocus,
    sectionVisibility: createDefaultSectionVisibility(),
    design: {
      ...createDefaultResumeDocumentDesignSettings(),
      themeId: profile.recommendedTheme,
    },
    about: {
      ...cloneAbout(profile.about),
      expertise: deriveResumeExpertiseFromSkills(profile.skills),
    },
    skills: profile.skills.map(cloneSkillGroup),
    certificates: profile.certificates.map(cloneCertificate),
    projects: profile.projects.map(cloneProject),
    experience: profile.experience.map(cloneExperience),
    education: profile.education.map(cloneEducation),
    footer: cloneFooter(profile.footer),
  }) ?? createBlankResumeDocument(title);
}

export function isBuiltInResumeTemplateId(value: string | undefined): value is ResumeProfileId {
  return typeof value === "string" && [
    "general",
    "security",
    "dev",
    "android",
    "ios",
    "applications",
    "systems",
    "pentest",
  ].includes(value);
}

export function cloneAbout(about: IAbout): IAbout {
  return { ...about };
}

export function cloneSkillGroup(group: ISkillGroup): ISkillGroup {
  return {
    group: group.group,
    items: group.items.map((item) => ({
      title: item.title,
      list: [...item.list],
      description: item.description ? [...item.description] : [],
    })),
  };
}

export function cloneCertificate(certificate: ICertificate): ICertificate {
  return { ...certificate };
}

export function cloneProject(project: IProject): IProject {
  return {
    ...project,
    contribution: [...project.contribution],
  };
}

export function cloneExperience(experience: IExperience): IExperience {
  return {
    ...experience,
    details: [...experience.details],
  };
}

export function cloneEducation(education: IEducation): IEducation {
  return {
    ...education,
    details: [...education.details],
  };
}

export function cloneFooter(footer: IFooter): IFooter {
  return { ...footer };
}
