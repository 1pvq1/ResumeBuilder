import type { ContentOrigin } from "../platform/module";
import type { ResumeDocumentId, ResumeSectionId } from "../resume/model";
import type { SourceFingerprint } from "../platform/content-sync";

export interface ShowcaseStory { origin: ContentOrigin; id: string; collectionId: string; projectSlug: string; title: string; eyebrow: string; hook: string; coverImage: string; gallery: string[]; angle: string; highlightPoints: string[]; ctaLabel: string; sortOrder: number; }
export interface ShowcaseCollection { origin: ContentOrigin; id: string; slug: string; title: string; summary: string; coverImage: string; storyIds: string[]; featured: boolean; }
export interface ShowcaseDraft { id: string; slug: string; collectionSlug: string; projectSlug: string; title: string; eyebrow: string; hook: string; angle: string; coverImage: string; gallery: string[]; highlightPoints: string[]; ctaLabel: string; createdAt: string; updatedAt: string; status: "draft"; sourceResumeDocumentId: ResumeDocumentId; sourceResumeSectionId: ResumeSectionId; sourceResumeItemId: string; sourceFingerprint: SourceFingerprint; }
