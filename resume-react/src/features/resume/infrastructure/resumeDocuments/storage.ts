import { dispatchWorkspaceStorageEvent } from "../../../../app/workspace/storageEvents";
import { getSharedContentStorage } from "../../../../app/storage/SharedContentClient";
import type { ResumeDocument } from "../../../../content/types";
import { normalizeResumeDocument } from "./normalize";
import type {
  EarliestStoredResumeDocumentsPayload,
  LegacyStoredResumeDocumentsPayload,
  OldestStoredResumeDocumentsPayload,
  PreviousStoredResumeDocumentsPayload,
  ResumeDocumentsStorage,
  StoredResumeDocumentsPayload,
  V6StoredResumeDocumentsPayload,
  VeryOldestStoredResumeDocumentsPayload,
} from "./types";

export const RESUME_DOCUMENTS_STORAGE_KEY = "resume-documents:v7";
export const V6_RESUME_DOCUMENTS_STORAGE_KEY = "resume-documents:v6";
export const PREVIOUS_RESUME_DOCUMENTS_STORAGE_KEY = "resume-documents:v5";
export const LEGACY_RESUME_DOCUMENTS_STORAGE_KEY = "resume-documents:v4";
export const EARLIEST_RESUME_DOCUMENTS_STORAGE_KEY = "resume-documents:v3";
export const OLDEST_RESUME_DOCUMENTS_STORAGE_KEY = "resume-documents:v2";
export const VERY_OLDEST_RESUME_DOCUMENTS_STORAGE_KEY = "resume-documents:v1";

export function getBrowserResumeDocumentsStorage(): ResumeDocumentsStorage | undefined {
  if (typeof window === "undefined") {
    return undefined;
  }

  return getSharedContentStorage() ?? window.localStorage;
}

export function readStoredResumeDocuments(storage?: ResumeDocumentsStorage): ResumeDocument[] {
  if (!storage) {
    return [];
  }

  const serialized = storage.getItem(RESUME_DOCUMENTS_STORAGE_KEY);
  const v6Serialized = serialized ? null : storage.getItem(V6_RESUME_DOCUMENTS_STORAGE_KEY);
  const previousSerialized = serialized || v6Serialized ? null : storage.getItem(PREVIOUS_RESUME_DOCUMENTS_STORAGE_KEY);
  const legacySerialized = serialized || v6Serialized || previousSerialized ? null : storage.getItem(LEGACY_RESUME_DOCUMENTS_STORAGE_KEY);
  const earliestSerialized = serialized || v6Serialized || previousSerialized || legacySerialized
    ? null
    : storage.getItem(EARLIEST_RESUME_DOCUMENTS_STORAGE_KEY);
  const oldestSerialized = serialized || v6Serialized || previousSerialized || legacySerialized || earliestSerialized
    ? null
    : storage.getItem(OLDEST_RESUME_DOCUMENTS_STORAGE_KEY);
  const veryOldestSerialized = serialized || v6Serialized || previousSerialized || legacySerialized || earliestSerialized || oldestSerialized
    ? null
    : storage.getItem(VERY_OLDEST_RESUME_DOCUMENTS_STORAGE_KEY);

  if (!serialized && !v6Serialized && !previousSerialized && !legacySerialized && !earliestSerialized && !oldestSerialized && !veryOldestSerialized) {
    return [];
  }

  try {
    const parsed = JSON.parse(serialized ?? v6Serialized ?? previousSerialized ?? legacySerialized ?? earliestSerialized ?? oldestSerialized ?? veryOldestSerialized ?? "null") as
      | Partial<StoredResumeDocumentsPayload>
      | Partial<V6StoredResumeDocumentsPayload>
      | Partial<PreviousStoredResumeDocumentsPayload>
      | Partial<LegacyStoredResumeDocumentsPayload>
      | Partial<EarliestStoredResumeDocumentsPayload>
      | Partial<OldestStoredResumeDocumentsPayload>
      | Partial<VeryOldestStoredResumeDocumentsPayload>
      | null;

    if (!parsed || (parsed.version !== 7 && parsed.version !== 6 && parsed.version !== 5 && parsed.version !== 4 && parsed.version !== 3 && parsed.version !== 2 && parsed.version !== 1) || !Array.isArray(parsed.documents)) {
      return [];
    }

    return parsed.documents
      .map((document) => normalizeResumeDocument(document))
      .filter((document): document is ResumeDocument => document !== null);
  } catch {
    return [];
  }
}

export function writeStoredResumeDocuments(documents: ResumeDocument[], storage?: ResumeDocumentsStorage) {
  if (!storage) {
    return;
  }

  const payload: StoredResumeDocumentsPayload = {
    version: 7,
    documents,
  };

  storage.setItem(RESUME_DOCUMENTS_STORAGE_KEY, JSON.stringify(payload));
  storage.removeItem?.(V6_RESUME_DOCUMENTS_STORAGE_KEY);
  storage.removeItem?.(PREVIOUS_RESUME_DOCUMENTS_STORAGE_KEY);
  storage.removeItem?.(LEGACY_RESUME_DOCUMENTS_STORAGE_KEY);
  storage.removeItem?.(EARLIEST_RESUME_DOCUMENTS_STORAGE_KEY);
  storage.removeItem?.(OLDEST_RESUME_DOCUMENTS_STORAGE_KEY);
  storage.removeItem?.(VERY_OLDEST_RESUME_DOCUMENTS_STORAGE_KEY);
  dispatchWorkspaceStorageEvent("resume-documents");
}
