import { builtInResumeTemplateIds } from "../../../../content/resumes";
import type {
  ResumeDesignSettings,
  ResumeDocument,
  ResumeTranslationSection,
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
import { normalizeResumeDesignSettings } from "../../resumeDesign";
import { deriveResumeExpertiseFromSkills, normalizeResumeExpertise } from "../../resumeExpertise";
import { createDefaultSectionVisibility, fallbackAvatar } from "./factories";

const resumeSectionIds: ResumeSectionId[] = [
  "about",
  "skills",
  "projects",
  "experience",
  "education",
  "certificates",
];

export function normalizeResumeDocument(candidate: unknown): ResumeDocument | null {
  if (!candidate || typeof candidate !== "object") {
    return null;
  }

  const document = candidate as Partial<ResumeDocument>;
  const id = normalizeRequiredString(document.id);

  if (!id) {
    return null;
  }

  const now = new Date().toISOString();
  const skills = normalizeSkillGroups(document.skills);

  return {
    id,
    locale: document.locale === "zh" ? "zh" : "en",
    translationGroupId: normalizeRequiredString(document.translationGroupId) ?? id,
    translationBaseline: normalizeTranslationBaseline(document.translationBaseline),
    title: normalizeRequiredString(document.title) ?? "Untitled Resume",
    sourceTemplateId: normalizeTemplateId(document.sourceTemplateId),
    createdAt: normalizeRequiredString(document.createdAt) ?? now,
    updatedAt: normalizeRequiredString(document.updatedAt) ?? now,
    status: "draft",
    targetRole: normalizeOptionalString(document.targetRole),
    sectionVisibility: normalizeSectionVisibility(document.sectionVisibility),
    design: normalizeDesign(document.design),
    skills,
    about: normalizeAbout(document.about, skills),
    certificates: normalizeCertificates(document.certificates),
    projects: normalizeProjects(document.projects),
    experience: normalizeExperience(document.experience),
    education: normalizeEducation(document.education),
    footer: normalizeFooter(document.footer),
  };
}

const translationSections: ResumeTranslationSection[] = ["overview", "about", "skills", "projects", "experience", "education", "certificates", "footer"];

function normalizeTranslationBaseline(value: unknown): ResumeDocument["translationBaseline"] {
  if (!value || typeof value !== "object") return {};
  const input = value as Record<string, unknown>;
  return Object.fromEntries(translationSections
    .filter((section) => typeof input[section] === "string")
    .map((section) => [section, input[section] as string])) as ResumeDocument["translationBaseline"];
}

export function normalizeDesign(value: unknown): ResumeDesignSettings {
  const design = normalizeResumeDesignSettings(value);
  const overrides = value && typeof value === "object"
    ? (value as { sectionAppearanceOverrides?: unknown }).sectionAppearanceOverrides
    : undefined;
  const hasAboutOverride = Boolean(
    overrides
    && typeof overrides === "object"
    && Object.prototype.hasOwnProperty.call(overrides, "about"),
  );

  if (hasAboutOverride) {
    return design;
  }

  return {
    ...design,
    sectionAppearanceOverrides: {
      ...design.sectionAppearanceOverrides,
      about: {
        tagDisplayMode: "icon",
        tagIconProvider: "brand",
      },
    },
  };
}

export function normalizeTemplateId(value: unknown): ResumeTemplateId | null {
  if (typeof value === "string" && builtInResumeTemplateIds.includes(value as ResumeTemplateId)) {
    return value as ResumeTemplateId;
  }

  return null;
}

export function normalizeRequiredString(value: unknown) {
  return typeof value === "string" && value.trim().length ? value.trim() : null;
}

export function normalizeOptionalString(value: unknown) {
  return typeof value === "string" ? value : "";
}

export function normalizeEnglishNameStyle(value: unknown): IAbout["englishNameStyle"] {
  return value === "north-america" || value === "east-asia" || value === "hong-kong"
    ? value
    : "international";
}

export function normalizeStringArray(value: unknown) {
  if (!Array.isArray(value)) {
    return [];
  }

  return value.filter((item): item is string => typeof item === "string");
}

export function normalizeAbout(value: unknown, skills: ISkillGroup[]): IAbout {
  const about = value && typeof value === "object" ? (value as Partial<IAbout>) : {};

  return {
    name: normalizeOptionalString(about.name),
    englishGivenName: normalizeOptionalString(about.englishGivenName),
    englishMiddleName: normalizeOptionalString(about.englishMiddleName),
    englishFamilyName: normalizeOptionalString(about.englishFamilyName),
    englishPreferredName: normalizeOptionalString(about.englishPreferredName),
    englishNameStyle: normalizeEnglishNameStyle(about.englishNameStyle),
    title: normalizeOptionalString(about.title),
    description: normalizeOptionalString(about.description),
    expertise: Array.isArray(about.expertise)
      ? normalizeResumeExpertise(about.expertise)
      : deriveResumeExpertiseFromSkills(skills),
    email: normalizeOptionalString(about.email),
    github: normalizeOptionalString(about.github),
    phone: normalizeOptionalString(about.phone),
    avatar: normalizeOptionalString(about.avatar) || fallbackAvatar,
  };
}

export function normalizeSkillGroups(value: unknown): ISkillGroup[] {
  if (!Array.isArray(value)) {
    return [];
  }

  return value.map((group) => {
    const candidate = group && typeof group === "object" ? (group as Partial<ISkillGroup>) : {};

    return {
      group: normalizeOptionalString(candidate.group),
      items: Array.isArray(candidate.items)
        ? candidate.items.map((item) => {
            const skillItem = item && typeof item === "object" ? item : {};

            return {
              title: normalizeOptionalString((skillItem as { title?: unknown }).title),
              list: normalizeStringArray((skillItem as { list?: unknown }).list),
              description: normalizeStringArray((skillItem as { description?: unknown }).description),
            };
          })
        : [],
    };
  });
}

export function normalizeCertificates(value: unknown): ICertificate[] {
  if (!Array.isArray(value)) {
    return [];
  }

  return value.map((certificate) => {
    const candidate = certificate && typeof certificate === "object" ? (certificate as Partial<ICertificate>) : {};

    return {
      name: normalizeOptionalString(candidate.name),
      org: normalizeOptionalString(candidate.org),
      time: normalizeOptionalString(candidate.time),
      img: normalizeOptionalString(candidate.img),
      id: normalizeOptionalString(candidate.id),
    };
  });
}

export function normalizeProjects(value: unknown): IProject[] {
  if (!Array.isArray(value)) {
    return [];
  }

  return value.map((project) => {
    const candidate = project && typeof project === "object" ? (project as Partial<IProject>) : {};

    return {
      title: normalizeOptionalString(candidate.title),
      time: normalizeOptionalString(candidate.time),
      tech: normalizeOptionalString(candidate.tech),
      repoUrl: normalizeOptionalString(candidate.repoUrl),
      summary: normalizeOptionalString(candidate.summary),
      contribution: normalizeStringArray(candidate.contribution),
    };
  });
}

export function normalizeExperience(value: unknown): IExperience[] {
  if (!Array.isArray(value)) {
    return [];
  }

  return value.map((experience) => {
    const candidate = experience && typeof experience === "object" ? (experience as Partial<IExperience>) : {};

    return {
      company: normalizeOptionalString(candidate.company),
      role: normalizeOptionalString(candidate.role),
      time: normalizeOptionalString(candidate.time),
      summary: normalizeOptionalString(candidate.summary),
      details: normalizeStringArray(candidate.details),
    };
  });
}

export function normalizeEducation(value: unknown): IEducation[] {
  if (!Array.isArray(value)) {
    return [];
  }

  return value.map((education) => {
    const candidate = education && typeof education === "object" ? (education as Partial<IEducation>) : {};

    return {
      school: normalizeOptionalString(candidate.school),
      major: normalizeOptionalString(candidate.major),
      degree: normalizeOptionalString(candidate.degree),
      time: normalizeOptionalString(candidate.time),
      details: normalizeStringArray(candidate.details),
    };
  });
}

export function normalizeFooter(value: unknown): IFooter {
  const footer = value && typeof value === "object" ? (value as Partial<IFooter>) : {};

  return {
    description: normalizeOptionalString(footer.description),
  };
}

export function normalizeSectionVisibility(value: unknown): ResumeSectionVisibility {
  const defaults = createDefaultSectionVisibility();
  const visibility = value && typeof value === "object"
    ? (value as Partial<Record<ResumeSectionId, boolean>>)
    : {};

  return resumeSectionIds.reduce<ResumeSectionVisibility>((result, sectionId) => {
    result[sectionId] = typeof visibility[sectionId] === "boolean" ? visibility[sectionId] : defaults[sectionId];
    return result;
  }, {} as ResumeSectionVisibility);
}
