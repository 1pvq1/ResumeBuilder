import type {
  ContentLink,
  ContentSeedSuggestion,
  ContentSyncSnapshot,
  PortfolioDraft,
  ResumeDocument,
  ResumeSectionId,
  ShowcaseDraft,
  SourceFingerprint,
} from "../../content/types";
import { getSuggestionDecision, type ContentSyncStorage, readContentSyncState } from "./contentSyncStorage";

interface ResumeSeedCandidate {
  suggestionId: string;
  sourceDocumentId: string;
  sourceSectionId: ResumeSectionId;
  sourceItemId: string;
  sourceFingerprint: SourceFingerprint;
  targetType: ContentSeedSuggestion["targetType"];
  targetModuleId: ContentSeedSuggestion["targetModuleId"];
  title: string;
  description: string;
  route: string;
}

export function buildContentSyncSnapshot({
  resumeDocuments,
  portfolioDrafts,
  showcaseDrafts,
  storage,
}: {
  resumeDocuments: readonly ResumeDocument[];
  portfolioDrafts: readonly PortfolioDraft[];
  showcaseDrafts: readonly ShowcaseDraft[];
  storage?: ContentSyncStorage;
}): ContentSyncSnapshot {
  const storedState = readContentSyncState(storage);
  const links = storedState.links;
  const suggestions = listResumeSeedCandidates(resumeDocuments).map((candidate) => {
    const linkedRecordId = resolveLinkedRecordId(candidate, links, portfolioDrafts, showcaseDrafts);
    const decision = getSuggestionDecision(candidate.suggestionId, candidate.sourceFingerprint, storage);
    return {
      id: candidate.suggestionId,
      sourceModuleId: "resume",
      sourceDocumentId: candidate.sourceDocumentId,
      sourceSectionId: candidate.sourceSectionId,
      sourceItemId: candidate.sourceItemId,
      sourceFingerprint: candidate.sourceFingerprint,
      targetModuleId: candidate.targetModuleId,
      targetType: candidate.targetType,
      title: candidate.title,
      description: candidate.description,
      route: candidate.route,
      status: decision?.disposition ?? (linkedRecordId ? "accepted" : "pending"),
      linkedRecordId: decision?.linkedRecordId ?? linkedRecordId ?? undefined,
    } satisfies ContentSeedSuggestion;
  });

  return {
    suggestions,
    links,
    updatedAt: new Date().toISOString(),
  };
}

export function derivePortfolioDraftFromSuggestion(
  suggestion: ContentSeedSuggestion,
  resumeDocuments: readonly ResumeDocument[],
  existingDrafts: readonly PortfolioDraft[],
  now = new Date().toISOString(),
): PortfolioDraft | null {
  const source = findResumeSourceItem(suggestion, resumeDocuments);
  if (!source || source.kind !== "project") {
    return null;
  }

  const slug = ensureUniqueSlug(slugify(source.item.title), existingDrafts.map((draft) => draft.slug));

  return {
    id: `portfolio-draft:${suggestion.sourceDocumentId}:${suggestion.sourceItemId}`,
    slug,
    title: source.item.title,
    subtitle: source.resume.targetRole || "Structured project draft",
    summary: source.item.summary,
    details: source.item.contribution,
    techStack: splitTechStack(source.item.tech),
    time: source.item.time,
    githubUrl: source.item.repoUrl,
    liveUrl: "",
    images: [],
    heroImage: "",
    gallery: [],
    challengesSolved: source.item.contribution.slice(0, 3),
    relatedPostSlugs: [],
    recommendedResumeProfileIds: source.resume.sourceTemplateId ? [source.resume.sourceTemplateId] : [],
    createdAt: now,
    updatedAt: now,
    status: "draft",
    sourceResumeDocumentId: suggestion.sourceDocumentId,
    sourceResumeSectionId: suggestion.sourceSectionId ?? "projects",
    sourceResumeItemId: suggestion.sourceItemId,
    sourceFingerprint: suggestion.sourceFingerprint,
  };
}

export function deriveShowcaseDraftFromSuggestion(
  suggestion: ContentSeedSuggestion,
  resumeDocuments: readonly ResumeDocument[],
  existingDrafts: readonly ShowcaseDraft[],
): ShowcaseDraft | null {
  const source = findResumeSourceItem(suggestion, resumeDocuments);
  if (!source) {
    return null;
  }

  const stem = source.kind === "project" ? source.item.title : `${source.item.company} ${source.item.role}`;
  const slug = ensureUniqueSlug(`${slugify(stem)}-story`, existingDrafts.map((draft) => draft.slug));
  const hook = source.kind === "project" ? source.item.summary : source.item.summary;
  const highlightPoints = source.kind === "project"
    ? source.item.contribution.slice(0, 3)
    : source.item.details.slice(0, 3);

  return {
    id: `showcase-draft:${suggestion.sourceDocumentId}:${suggestion.sourceItemId}`,
    slug,
    collectionSlug: "resume-seeds",
    projectSlug: slugify(stem),
    title: stem,
    eyebrow: source.kind === "project" ? "Resume project seed" : "Resume experience seed",
    hook,
    angle: source.kind === "project"
      ? "Turn this structured project entry into a deeper case-study narrative."
      : "Expand this experience entry into a structured showcase story with outcomes, context, and artifacts.",
    coverImage: "",
    gallery: [],
    highlightPoints,
    ctaLabel: "Open draft story",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    status: "draft",
    sourceResumeDocumentId: suggestion.sourceDocumentId,
    sourceResumeSectionId: suggestion.sourceSectionId ?? "projects",
    sourceResumeItemId: suggestion.sourceItemId,
    sourceFingerprint: suggestion.sourceFingerprint,
  };
}

export function createContentLink({
  suggestion,
  targetRecordId,
  createdAt,
}: {
  suggestion: ContentSeedSuggestion;
  targetRecordId: string;
  createdAt: string;
}): ContentLink {
  return {
    id: `${suggestion.id}:${suggestion.targetType}`,
    sourceModuleId: "resume",
    sourceDocumentId: suggestion.sourceDocumentId,
    sourceSectionId: suggestion.sourceSectionId,
    sourceItemId: suggestion.sourceItemId,
    sourceFingerprint: suggestion.sourceFingerprint,
    targetModuleId: suggestion.targetModuleId,
    targetType: suggestion.targetType,
    targetRecordId,
    createdAt,
    updatedAt: createdAt,
  };
}

export function formatSyncNotificationDetail(suggestion: ContentSeedSuggestion) {
  return suggestion.description;
}

function listResumeSeedCandidates(resumeDocuments: readonly ResumeDocument[]): ResumeSeedCandidate[] {
  return resumeDocuments.flatMap((resume) => [
    ...resume.projects.map((project, index) => {
      const sourceItemId = createItemId("projects", index, project.title);
      const sourceFingerprint = createSourceFingerprint(project);
      return [
        {
          suggestionId: `portfolio-project:${resume.id}:${sourceItemId}`,
          sourceDocumentId: resume.id,
          sourceSectionId: "projects" as const,
          sourceItemId,
          sourceFingerprint,
          targetType: "portfolio-project" as const,
          targetModuleId: "portfolio" as const,
          title: `Seed Portfolio draft for ${project.title}`,
          description: `Create a project draft from the Resume entry "${project.title}" so it can be refined into a full Portfolio record.`,
          route: "/portfolio",
        },
        {
          suggestionId: `showcase-story:${resume.id}:${sourceItemId}`,
          sourceDocumentId: resume.id,
          sourceSectionId: "projects" as const,
          sourceItemId,
          sourceFingerprint,
          targetType: "showcase-story" as const,
          targetModuleId: "showcase" as const,
          title: `Seed Showcase story for ${project.title}`,
          description: `Use the Resume project "${project.title}" as a starting point for a more narrative Showcase story.`,
          route: "/showcase",
        },
      ];
    }).flat(),
    ...resume.experience.map((experience, index) => {
      const sourceItemId = createItemId("experience", index, `${experience.company}-${experience.role}`);
      const sourceFingerprint = createSourceFingerprint(experience);
      return {
        suggestionId: `showcase-story:${resume.id}:${sourceItemId}`,
        sourceDocumentId: resume.id,
        sourceSectionId: "experience" as const,
        sourceItemId,
        sourceFingerprint,
        targetType: "showcase-story" as const,
        targetModuleId: "showcase" as const,
        title: `Seed Showcase story for ${experience.company}`,
        description: `Turn the ${experience.role} experience at ${experience.company} into a structured Showcase draft with context and outcomes.`,
        route: "/showcase",
      };
    }),
  ]);
}

function resolveLinkedRecordId(
  candidate: ResumeSeedCandidate,
  links: readonly ContentLink[],
  portfolioDrafts: readonly PortfolioDraft[],
  showcaseDrafts: readonly ShowcaseDraft[],
) {
  const link = links.find(
    (current) => current.sourceDocumentId === candidate.sourceDocumentId
      && current.sourceItemId === candidate.sourceItemId
      && current.targetType === candidate.targetType,
  );

  if (!link) {
    return null;
  }

  if (candidate.targetType === "portfolio-project") {
    return portfolioDrafts.some((draft) => draft.id === link.targetRecordId) ? link.targetRecordId : null;
  }

  if (candidate.targetType === "showcase-story") {
    return showcaseDrafts.some((draft) => draft.id === link.targetRecordId) ? link.targetRecordId : null;
  }

  return null;
}

function findResumeSourceItem(
  suggestion: ContentSeedSuggestion,
  resumeDocuments: readonly ResumeDocument[],
):
  | { kind: "project"; resume: ResumeDocument; item: ResumeDocument["projects"][number] }
  | { kind: "experience"; resume: ResumeDocument; item: ResumeDocument["experience"][number] }
  | null {
  const resume = resumeDocuments.find((document) => document.id === suggestion.sourceDocumentId);
  if (!resume) {
    return null;
  }

  if (suggestion.sourceSectionId === "projects") {
    const project = resume.projects.find((item, index) =>
      createItemId("projects", index, item.title) === suggestion.sourceItemId,
    );
    return project ? { kind: "project", resume, item: project } : null;
  }

  if (suggestion.sourceSectionId === "experience") {
    const experience = resume.experience.find((item, index) =>
      createItemId("experience", index, `${item.company}-${item.role}`) === suggestion.sourceItemId,
    );
    return experience ? { kind: "experience", resume, item: experience } : null;
  }

  return null;
}

function createItemId(sectionId: ResumeSectionId, index: number, title: string) {
  return `${sectionId}:${index}:${slugify(title).slice(0, 48)}`;
}

export function createSourceFingerprint(value: unknown) {
  const serialized = JSON.stringify(value);
  let hash = 0;

  for (let index = 0; index < serialized.length; index += 1) {
    hash = (hash * 31 + serialized.charCodeAt(index)) | 0;
  }

  return `src-${Math.abs(hash).toString(36)}`;
}

function splitTechStack(tech: string) {
  return tech
    .split(/[|,/]/)
    .map((value) => value.trim())
    .filter(Boolean);
}

function ensureUniqueSlug(baseSlug: string, usedSlugs: readonly string[]) {
  const normalized = baseSlug || "draft";
  if (!usedSlugs.includes(normalized)) {
    return normalized;
  }

  let suffix = 2;
  while (usedSlugs.includes(`${normalized}-${suffix}`)) {
    suffix += 1;
  }

  return `${normalized}-${suffix}`;
}

export function slugify(value: string) {
  return value
    .toLocaleLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 72);
}
