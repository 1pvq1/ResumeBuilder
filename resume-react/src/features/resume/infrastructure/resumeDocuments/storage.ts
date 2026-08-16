import { dispatchWorkspaceStorageEvent } from "../../../../app/workspace/storageEvents";
import type { ResumeDocument } from "../../../../content/types";
import { normalizeResumeDocument } from "./normalize";
import type {
  EarliestStoredResumeDocumentsPayload,
  LegacyStoredResumeDocumentsPayload,
  PreviousStoredResumeDocumentsPayload,
  ResumeDocumentsStorage,
  StoredResumeDocumentsPayload,
} from "./types";

export const RESUME_DOCUMENTS_STORAGE_KEY = "resume-documents:v4";
export const PREVIOUS_RESUME_DOCUMENTS_STORAGE_KEY = "resume-documents:v3";
export const LEGACY_RESUME_DOCUMENTS_STORAGE_KEY = "resume-documents:v2";
export const EARLIEST_RESUME_DOCUMENTS_STORAGE_KEY = "resume-documents:v1";

export function getBrowserResumeDocumentsStorage(): ResumeDocumentsStorage | undefined {
  if (typeof window === "undefined") {
    return undefined;
  }

  return window.localStorage;
}

export function readStoredResumeDocuments(storage?: ResumeDocumentsStorage): ResumeDocument[] {
  if (!storage) {
    return [];
  }

  const serialized = storage.getItem(RESUME_DOCUMENTS_STORAGE_KEY);
  const previousSerialized = serialized ? null : storage.getItem(PREVIOUS_RESUME_DOCUMENTS_STORAGE_KEY);
  const legacySerialized = serialized || previousSerialized ? null : storage.getItem(LEGACY_RESUME_DOCUMENTS_STORAGE_KEY);
  const earliestSerialized = serialized || previousSerialized || legacySerialized
    ? null
    : storage.getItem(EARLIEST_RESUME_DOCUMENTS_STORAGE_KEY);

  if (!serialized && !previousSerialized && !legacySerialized && !earliestSerialized) {
    return [];
  }

  try {
    const parsed = JSON.parse(serialized ?? previousSerialized ?? legacySerialized ?? earliestSerialized ?? "null") as
      | Partial<StoredResumeDocumentsPayload>
      | Partial<PreviousStoredResumeDocumentsPayload>
      | Partial<LegacyStoredResumeDocumentsPayload>
      | Partial<EarliestStoredResumeDocumentsPayload>
      | null;

    if (!parsed || (parsed.version !== 4 && parsed.version !== 3 && parsed.version !== 2 && parsed.version !== 1) || !Array.isArray(parsed.documents)) {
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
    version: 4,
    documents,
  };

  storage.setItem(RESUME_DOCUMENTS_STORAGE_KEY, JSON.stringify(payload));
  storage.removeItem?.(PREVIOUS_RESUME_DOCUMENTS_STORAGE_KEY);
  storage.removeItem?.(LEGACY_RESUME_DOCUMENTS_STORAGE_KEY);
  storage.removeItem?.(EARLIEST_RESUME_DOCUMENTS_STORAGE_KEY);
  dispatchWorkspaceStorageEvent("resume-documents");
}
