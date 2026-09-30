import type { PortfolioDraft } from "../../../content/types";
import { dispatchWorkspaceStorageEvent } from "../../../app/workspace/storageEvents";
import { getSharedContentStorage } from "../../../app/storage/SharedContentClient";

export interface PortfolioDraftsStorage {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem?: (key: string) => void;
}

interface StoredPortfolioDraftsPayload {
  version: 1;
  drafts: PortfolioDraft[];
}

export const PORTFOLIO_DRAFTS_STORAGE_KEY = "portfolio-drafts:v1";

export function getBrowserPortfolioDraftsStorage(): PortfolioDraftsStorage | undefined {
  if (typeof window === "undefined") {
    return undefined;
  }

  return getSharedContentStorage() ?? window.localStorage;
}

export function listPortfolioDrafts(storage?: PortfolioDraftsStorage) {
  return readStoredPortfolioDrafts(storage)
    .sort((left, right) => right.updatedAt.localeCompare(left.updatedAt));
}

export function findPortfolioDraftBySlug(slug: string, storage?: PortfolioDraftsStorage) {
  return readStoredPortfolioDrafts(storage).find((draft) => draft.slug === slug) ?? null;
}

export function savePortfolioDraft(draft: PortfolioDraft, storage?: PortfolioDraftsStorage) {
  const drafts = readStoredPortfolioDrafts(storage);
  const nextDraft = normalizePortfolioDraft(draft);
  if (!nextDraft) {
    return null;
  }
  writeStoredPortfolioDrafts(
    [...drafts.filter((current) => current.id !== nextDraft.id && current.slug !== nextDraft.slug), nextDraft],
    storage,
  );
  return nextDraft;
}

function readStoredPortfolioDrafts(storage?: PortfolioDraftsStorage) {
  if (!storage) {
    return [];
  }

  const serialized = storage.getItem(PORTFOLIO_DRAFTS_STORAGE_KEY);

  if (!serialized) {
    return [];
  }

  try {
    const parsed = JSON.parse(serialized) as Partial<StoredPortfolioDraftsPayload> | null;

    if (!parsed || parsed.version !== 1 || !Array.isArray(parsed.drafts)) {
      return [];
    }

    return parsed.drafts
      .map(normalizePortfolioDraft)
      .filter((draft): draft is PortfolioDraft => draft !== null);
  } catch {
    return [];
  }
}

function writeStoredPortfolioDrafts(drafts: PortfolioDraft[], storage?: PortfolioDraftsStorage) {
  if (!storage) {
    return;
  }

  storage.setItem(PORTFOLIO_DRAFTS_STORAGE_KEY, JSON.stringify({ version: 1, drafts }));
  dispatchWorkspaceStorageEvent("portfolio-drafts");
}

function normalizePortfolioDraft(draft: PortfolioDraft | null | undefined): PortfolioDraft | null {
  if (!draft || typeof draft !== "object") {
    return null;
  }

  if (
    typeof draft.id !== "string"
    || typeof draft.slug !== "string"
    || typeof draft.title !== "string"
    || typeof draft.subtitle !== "string"
    || typeof draft.summary !== "string"
    || !Array.isArray(draft.details)
    || !Array.isArray(draft.techStack)
    || typeof draft.time !== "string"
    || !Array.isArray(draft.images)
    || !Array.isArray(draft.challengesSolved)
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
    details: draft.details.filter((value): value is string => typeof value === "string"),
    techStack: draft.techStack.filter((value): value is string => typeof value === "string"),
    images: draft.images.filter((value): value is string => typeof value === "string"),
    challengesSolved: draft.challengesSolved.filter((value): value is string => typeof value === "string"),
    gallery: draft.gallery?.filter((value): value is string => typeof value === "string") ?? [],
    relatedPostSlugs: draft.relatedPostSlugs?.filter((value): value is string => typeof value === "string") ?? [],
    recommendedResumeProfileIds: draft.recommendedResumeProfileIds?.filter((value): value is string => typeof value === "string") ?? [],
    status: "draft",
  };
}
