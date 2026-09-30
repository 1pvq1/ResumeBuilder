import type { ShowcaseDraft } from "../../../content/types";
import { dispatchWorkspaceStorageEvent } from "../../../app/workspace/storageEvents";
import { getSharedContentStorage } from "../../../app/storage/SharedContentClient";

export interface ShowcaseDraftsStorage {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem?: (key: string) => void;
}

interface StoredShowcaseDraftsPayload {
  version: 1;
  drafts: ShowcaseDraft[];
}

export const SHOWCASE_DRAFTS_STORAGE_KEY = "showcase-drafts:v1";

export function getBrowserShowcaseDraftsStorage(): ShowcaseDraftsStorage | undefined {
  if (typeof window === "undefined") {
    return undefined;
  }

  return getSharedContentStorage() ?? window.localStorage;
}

export function listShowcaseDrafts(storage?: ShowcaseDraftsStorage) {
  return readStoredShowcaseDrafts(storage)
    .sort((left, right) => right.updatedAt.localeCompare(left.updatedAt));
}

export function findShowcaseDraftBySlug(slug: string, storage?: ShowcaseDraftsStorage) {
  return readStoredShowcaseDrafts(storage).find((draft) => draft.slug === slug) ?? null;
}

export function saveShowcaseDraft(draft: ShowcaseDraft, storage?: ShowcaseDraftsStorage) {
  const drafts = readStoredShowcaseDrafts(storage);
  const nextDraft = normalizeShowcaseDraft(draft);
  if (!nextDraft) {
    return null;
  }
  writeStoredShowcaseDrafts(
    [...drafts.filter((current) => current.id !== nextDraft.id && current.slug !== nextDraft.slug), nextDraft],
    storage,
  );
  return nextDraft;
}

function readStoredShowcaseDrafts(storage?: ShowcaseDraftsStorage) {
  if (!storage) {
    return [];
  }

  const serialized = storage.getItem(SHOWCASE_DRAFTS_STORAGE_KEY);

  if (!serialized) {
    return [];
  }

  try {
    const parsed = JSON.parse(serialized) as Partial<StoredShowcaseDraftsPayload> | null;

    if (!parsed || parsed.version !== 1 || !Array.isArray(parsed.drafts)) {
      return [];
    }

    return parsed.drafts
      .map(normalizeShowcaseDraft)
      .filter((draft): draft is ShowcaseDraft => draft !== null);
  } catch {
    return [];
  }
}

function writeStoredShowcaseDrafts(drafts: ShowcaseDraft[], storage?: ShowcaseDraftsStorage) {
  if (!storage) {
    return;
  }

  storage.setItem(SHOWCASE_DRAFTS_STORAGE_KEY, JSON.stringify({ version: 1, drafts }));
  dispatchWorkspaceStorageEvent("showcase-drafts");
}

function normalizeShowcaseDraft(draft: ShowcaseDraft | null | undefined): ShowcaseDraft | null {
  if (!draft || typeof draft !== "object") {
    return null;
  }

  if (
    typeof draft.id !== "string"
    || typeof draft.slug !== "string"
    || typeof draft.collectionSlug !== "string"
    || typeof draft.projectSlug !== "string"
    || typeof draft.title !== "string"
    || typeof draft.eyebrow !== "string"
    || typeof draft.hook !== "string"
    || typeof draft.angle !== "string"
    || typeof draft.coverImage !== "string"
    || !Array.isArray(draft.gallery)
    || !Array.isArray(draft.highlightPoints)
    || typeof draft.ctaLabel !== "string"
    || typeof draft.createdAt !== "string"
    || typeof draft.updatedAt !== "string"
    || typeof draft.sourceResumeDocumentId !== "string"
    || typeof draft.sourceResumeSectionId !== "string"
    || typeof draft.sourceResumeItemId !== "string"
    || typeof draft.sourceFingerprint !== "string"
  ) {
    return null;
  }

  return {
    ...draft,
    gallery: draft.gallery.filter((value): value is string => typeof value === "string"),
    highlightPoints: draft.highlightPoints.filter((value): value is string => typeof value === "string"),
    status: "draft",
  };
}
