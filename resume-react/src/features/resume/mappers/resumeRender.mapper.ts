import type {
  ResumeDocument,
  ResumeDesignSettings,
  ResumeProfile,
  ResumeSectionId,
  ResumeSectionVisibility,
} from "../../../content/types";
import type {
  IAbout,
  ICertificate,
  IEducation,
  IExperience,
  IFooter,
  IProject,
  ISkillGroup,
} from "../../../domain/resume.types";
import { defaultResumeDesignSettings } from "../resumeDesign";

export interface RenderableResume {
  id: string;
  printTitle: string;
  viewerEyebrow: string;
  sectionVisibility?: ResumeSectionVisibility;
  design: ResumeDesignSettings;
  about: IAbout;
  skills: ISkillGroup[];
  certificates: ICertificate[];
  projects: IProject[];
  experience: IExperience[];
  education: IEducation[];
  footer: IFooter;
}

export function toRenderableProfile(profile: ResumeProfile): RenderableResume {
  return {
    id: profile.id,
    printTitle: profile.printTitle,
    viewerEyebrow: profile.professionalFocus,
    design: {
      ...defaultResumeDesignSettings,
      themeId: profile.recommendedTheme,
    },
    about: profile.about,
    skills: profile.skills,
    certificates: profile.certificates,
    projects: profile.projects,
    experience: profile.experience,
    education: profile.education,
    footer: profile.footer,
  };
}

export function toRenderableDocument(document: ResumeDocument): RenderableResume {
  return {
    id: document.id,
    printTitle: document.title,
    viewerEyebrow: document.targetRole || document.title,
    sectionVisibility: document.sectionVisibility,
    design: document.design,
    about: document.about,
    skills: document.skills,
    certificates: document.certificates,
    projects: document.projects,
    experience: document.experience,
    education: document.education,
    footer: document.footer,
  };
}

export function isSectionVisible(visibility: ResumeSectionVisibility | undefined, sectionId: ResumeSectionId) {
  return visibility ? visibility[sectionId] : true;
}

export function deriveResumeExpertise(resume: RenderableResume, limit = 8) {
  const expertise: string[] = [];
  const seen = new Set<string>();

  for (const group of resume.skills) {
    for (const item of group.items) {
      for (const tag of item.list) {
        const trimmed = tag.trim();

        if (!trimmed) {
          continue;
        }

        const key = trimmed.toLowerCase();

        if (seen.has(key)) {
          continue;
        }

        seen.add(key);
        expertise.push(trimmed);

        if (expertise.length >= limit) {
          return expertise;
        }
      }
    }
  }

  return expertise;
}
