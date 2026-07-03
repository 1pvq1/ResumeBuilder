import { builtInResumeTemplateIds, getResumeProfile } from "../../../content/resumes";
import type {
  ResumeDocument,
  ResumeDesignSettings,
  ResumeDocumentId,
  ResumeDocumentSummary,
  ResumeProfileId,
  ResumeSectionId,
  ResumeSectionVisibility,
  ResumeTemplateId,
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
import { defaultResumeDesignSettings, normalizeResumeDesignSettings } from "../resumeDesign";
import { dispatchWorkspaceStorageEvent } from "../../../app/workspace/storageEvents";

export interface ResumeDocumentsStorage {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem?: (key: string) => void;
}

interface StoredResumeDocumentsPayload {
  version: 3;
  documents: ResumeDocument[];
}

interface PreviousStoredResumeDocumentsPayload {
  version: 2;
  documents: ResumeDocument[];
}

interface LegacyStoredResumeDocumentsPayload {
  version: 1;
  documents: Array<Omit<ResumeDocument, "design">>;
}

export const RESUME_DOCUMENTS_STORAGE_KEY = "resume-documents:v3";
export const PREVIOUS_RESUME_DOCUMENTS_STORAGE_KEY = "resume-documents:v2";
export const LEGACY_RESUME_DOCUMENTS_STORAGE_KEY = "resume-documents:v1";

const resumeSectionIds: ResumeSectionId[] = [
  "about",
  "skills",
  "projects",
  "experience",
  "education",
  "certificates",
];

const fallbackProfile = getResumeProfile("general");
const fallbackAvatar = fallbackProfile?.about.avatar ?? "";

export function getBrowserResumeDocumentsStorage(): ResumeDocumentsStorage | undefined {
  if (typeof window === "undefined") {
    return undefined;
  }

  return window.localStorage;
}

export function createResumeDocumentRecord(input?: { templateId?: ResumeTemplateId; title?: string }, storage?: ResumeDocumentsStorage) {
  const document = input?.templateId
    ? createResumeDocumentFromTemplate(input.templateId, input.title)
    : createBlankResumeDocument(input?.title);

  const documents = readStoredResumeDocuments(storage);
  writeStoredResumeDocuments([document, ...documents], storage);
  return document;
}

export function createBlankResumeDocument(title = "Untitled Resume"): ResumeDocument {
  const now = new Date().toISOString();

  return {
    id: createResumeDocumentId(),
    title,
    sourceTemplateId: null,
    createdAt: now,
    updatedAt: now,
    status: "draft",
    targetRole: "",
    sectionVisibility: createDefaultSectionVisibility(),
    design: { ...defaultResumeDesignSettings },
    about: {
      name: "",
      englishGivenName: "",
      englishMiddleName: "",
      englishFamilyName: "",
      englishPreferredName: "",
      englishNameStyle: "international",
      title: "",
      description: "",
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
    title: title ?? `${profile.label} Copy`,
    sourceTemplateId: profile.id,
    createdAt: now,
    updatedAt: now,
    status: "draft",
    targetRole: profile.professionalFocus,
    sectionVisibility: createDefaultSectionVisibility(),
    design: {
      ...defaultResumeDesignSettings,
      themeId: profile.recommendedTheme,
    },
    about: cloneAbout(profile.about),
    skills: profile.skills.map(cloneSkillGroup),
    certificates: profile.certificates.map(cloneCertificate),
    projects: profile.projects.map(cloneProject),
    experience: profile.experience.map(cloneExperience),
    education: profile.education.map(cloneEducation),
    footer: cloneFooter(profile.footer),
  }) ?? createBlankResumeDocument(title);
}

export function listResumeDocumentRecords(storage?: ResumeDocumentsStorage): ResumeDocumentSummary[] {
  return readStoredResumeDocuments(storage)
    .sort((left, right) => right.updatedAt.localeCompare(left.updatedAt))
    .map((document) => ({
      id: document.id,
      title: document.title,
      sourceTemplateId: document.sourceTemplateId,
      createdAt: document.createdAt,
      updatedAt: document.updatedAt,
      status: document.status,
      aboutName: document.about.name,
      targetRole: document.targetRole,
    }));
}

export function listResumeDocumentDetails(storage?: ResumeDocumentsStorage) {
  return readStoredResumeDocuments(storage);
}

export function getResumeDocumentRecord(id: ResumeDocumentId, storage?: ResumeDocumentsStorage) {
  return readStoredResumeDocuments(storage).find((document) => document.id === id) ?? null;
}

export function updateResumeDocumentRecord(
  id: ResumeDocumentId,
  nextValue: Partial<ResumeDocument> | ResumeDocument,
  storage?: ResumeDocumentsStorage,
) {
  const documents = readStoredResumeDocuments(storage);
  const currentDocument = documents.find((document) => document.id === id);

  if (!currentDocument) {
    return null;
  }

  const updatedDocument = normalizeResumeDocument({
    ...currentDocument,
    ...nextValue,
    id: currentDocument.id,
    createdAt: currentDocument.createdAt,
    updatedAt: new Date().toISOString(),
  });

  if (!updatedDocument) {
    return null;
  }

  writeStoredResumeDocuments(
    documents.map((document) => (document.id === id ? updatedDocument : document)),
    storage,
  );
  return updatedDocument;
}

export function deleteResumeDocumentRecord(id: ResumeDocumentId, storage?: ResumeDocumentsStorage) {
  const documents = readStoredResumeDocuments(storage);
  const nextDocuments = documents.filter((document) => document.id !== id);
  const deleted = nextDocuments.length !== documents.length;

  if (!deleted) {
    return false;
  }

  writeStoredResumeDocuments(nextDocuments, storage);
  return true;
}

export function duplicateResumeDocumentRecord(id: ResumeDocumentId, storage?: ResumeDocumentsStorage) {
  const currentDocument = getResumeDocumentRecord(id, storage);

  if (!currentDocument) {
    return null;
  }

  const now = new Date().toISOString();
  const duplicateDocument = normalizeResumeDocument({
    ...currentDocument,
    id: createResumeDocumentId(),
    title: `${currentDocument.title} Copy`,
    createdAt: now,
    updatedAt: now,
  });

  if (!duplicateDocument) {
    return null;
  }

  const documents = readStoredResumeDocuments(storage);
  writeStoredResumeDocuments([duplicateDocument, ...documents], storage);
  return duplicateDocument;
}

export function isBuiltInResumeTemplateId(value: string | undefined): value is ResumeProfileId {
  return typeof value === "string" && builtInResumeTemplateIds.includes(value as ResumeProfileId);
}

function readStoredResumeDocuments(storage?: ResumeDocumentsStorage): ResumeDocument[] {
  if (!storage) {
    return [];
  }

  const serialized = storage.getItem(RESUME_DOCUMENTS_STORAGE_KEY);
  const previousSerialized = serialized ? null : storage.getItem(PREVIOUS_RESUME_DOCUMENTS_STORAGE_KEY);
  const legacySerialized = serialized || previousSerialized ? null : storage.getItem(LEGACY_RESUME_DOCUMENTS_STORAGE_KEY);

  if (!serialized && !previousSerialized && !legacySerialized) {
    return [];
  }

  try {
    const parsed = JSON.parse(serialized ?? previousSerialized ?? legacySerialized ?? "null") as
      | Partial<StoredResumeDocumentsPayload>
      | Partial<PreviousStoredResumeDocumentsPayload>
      | Partial<LegacyStoredResumeDocumentsPayload>
      | null;

    if (!parsed || (parsed.version !== 3 && parsed.version !== 2 && parsed.version !== 1) || !Array.isArray(parsed.documents)) {
      return [];
    }

    return parsed.documents
      .map((document) => normalizeResumeDocument(document))
      .filter((document): document is ResumeDocument => document !== null);
  } catch {
    return [];
  }
}

function writeStoredResumeDocuments(documents: ResumeDocument[], storage?: ResumeDocumentsStorage) {
  if (!storage) {
    return;
  }

  const payload: StoredResumeDocumentsPayload = {
    version: 3,
    documents,
  };

  storage.setItem(RESUME_DOCUMENTS_STORAGE_KEY, JSON.stringify(payload));
  storage.removeItem?.(PREVIOUS_RESUME_DOCUMENTS_STORAGE_KEY);
  storage.removeItem?.(LEGACY_RESUME_DOCUMENTS_STORAGE_KEY);
  dispatchWorkspaceStorageEvent("resume-documents");
}

function createResumeDocumentId() {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }

  return `resume-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}

function createDefaultSectionVisibility(): ResumeSectionVisibility {
  return resumeSectionIds.reduce<ResumeSectionVisibility>((visibility, sectionId) => {
    visibility[sectionId] = true;
    return visibility;
  }, {} as ResumeSectionVisibility);
}

function normalizeResumeDocument(candidate: unknown): ResumeDocument | null {
  if (!candidate || typeof candidate !== "object") {
    return null;
  }

  const document = candidate as Partial<ResumeDocument>;
  const id = normalizeRequiredString(document.id);

  if (!id) {
    return null;
  }

  const now = new Date().toISOString();

  return {
    id,
    title: normalizeRequiredString(document.title) ?? "Untitled Resume",
    sourceTemplateId: normalizeTemplateId(document.sourceTemplateId),
    createdAt: normalizeRequiredString(document.createdAt) ?? now,
    updatedAt: normalizeRequiredString(document.updatedAt) ?? now,
    status: "draft",
    targetRole: normalizeOptionalString(document.targetRole),
    sectionVisibility: normalizeSectionVisibility(document.sectionVisibility),
    design: normalizeDesign(document.design),
    about: normalizeAbout(document.about),
    skills: normalizeSkillGroups(document.skills),
    certificates: normalizeCertificates(document.certificates),
    projects: normalizeProjects(document.projects),
    experience: normalizeExperience(document.experience),
    education: normalizeEducation(document.education),
    footer: normalizeFooter(document.footer),
  };
}

function normalizeDesign(value: unknown): ResumeDesignSettings {
  return normalizeResumeDesignSettings(value);
}

function normalizeTemplateId(value: unknown): ResumeTemplateId | null {
  if (typeof value === "string" && builtInResumeTemplateIds.includes(value as ResumeTemplateId)) {
    return value as ResumeTemplateId;
  }

  return null;
}

function normalizeRequiredString(value: unknown) {
  return typeof value === "string" && value.trim().length ? value.trim() : null;
}

function normalizeOptionalString(value: unknown) {
  return typeof value === "string" ? value : "";
}

function normalizeEnglishNameStyle(value: unknown): IAbout["englishNameStyle"] {
  return value === "north-america" || value === "east-asia" || value === "hong-kong"
    ? value
    : "international";
}

function normalizeStringArray(value: unknown) {
  if (!Array.isArray(value)) {
    return [];
  }

  return value.filter((item): item is string => typeof item === "string");
}

function normalizeAbout(value: unknown): IAbout {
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
    email: normalizeOptionalString(about.email),
    github: normalizeOptionalString(about.github),
    phone: normalizeOptionalString(about.phone),
    avatar: normalizeOptionalString(about.avatar) || fallbackAvatar,
  };
}

function normalizeSkillGroups(value: unknown): ISkillGroup[] {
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

function normalizeCertificates(value: unknown): ICertificate[] {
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

function normalizeProjects(value: unknown): IProject[] {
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

function normalizeExperience(value: unknown): IExperience[] {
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

function normalizeEducation(value: unknown): IEducation[] {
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

function normalizeFooter(value: unknown): IFooter {
  const footer = value && typeof value === "object" ? (value as Partial<IFooter>) : {};

  return {
    description: normalizeOptionalString(footer.description),
  };
}

function normalizeSectionVisibility(value: unknown): ResumeSectionVisibility {
  const visibility = value && typeof value === "object"
    ? (value as Partial<Record<ResumeSectionId, boolean>>)
    : {};

  return resumeSectionIds.reduce<ResumeSectionVisibility>((result, sectionId) => {
    result[sectionId] = typeof visibility[sectionId] === "boolean" ? visibility[sectionId] : true;
    return result;
  }, {} as ResumeSectionVisibility);
}

function cloneAbout(about: IAbout): IAbout {
  return { ...about };
}

function cloneSkillGroup(group: ISkillGroup): ISkillGroup {
  return {
    group: group.group,
    items: group.items.map((item) => ({
      title: item.title,
      list: [...item.list],
      description: item.description ? [...item.description] : [],
    })),
  };
}

function cloneCertificate(certificate: ICertificate): ICertificate {
  return { ...certificate };
}

function cloneProject(project: IProject): IProject {
  return {
    ...project,
    contribution: [...project.contribution],
  };
}

function cloneExperience(experience: IExperience): IExperience {
  return {
    ...experience,
    details: [...experience.details],
  };
}

function cloneEducation(education: IEducation): IEducation {
  return {
    ...education,
    details: [...education.details],
  };
}

function cloneFooter(footer: IFooter): IFooter {
  return { ...footer };
}
