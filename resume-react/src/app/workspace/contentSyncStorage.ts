import type { ContentLink, SuggestionDisposition, SourceFingerprint } from "../../content/types";
import { dispatchWorkspaceStorageEvent } from "./storageEvents";
import { getSharedContentStorage } from "../storage/SharedContentClient";

export interface ContentSyncStorage {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem?: (key: string) => void;
}

interface StoredSuggestionDecision {
  suggestionId: string;
  fingerprint: SourceFingerprint;
  disposition: Exclude<SuggestionDisposition, "pending">;
  linkedRecordId?: string;
  updatedAt: string;
}

interface StoredContentSyncPayload {
  version: 1;
  decisions: StoredSuggestionDecision[];
  links: ContentLink[];
}

export const CONTENT_SYNC_STORAGE_KEY = "platform-content-sync:v1";

export function getBrowserContentSyncStorage(): ContentSyncStorage | undefined {
  if (typeof window === "undefined") {
    return undefined;
  }

  return getSharedContentStorage() ?? window.localStorage;
}

export function readContentSyncState(storage?: ContentSyncStorage) {
  if (!storage) {
    return emptyState();
  }

  const serialized = storage.getItem(CONTENT_SYNC_STORAGE_KEY);

  if (!serialized) {
    return emptyState();
  }

  try {
    const parsed = JSON.parse(serialized) as Partial<StoredContentSyncPayload> | null;
    if (!parsed || parsed.version !== 1 || !Array.isArray(parsed.decisions) || !Array.isArray(parsed.links)) {
      return emptyState();
    }

    return {
      decisions: parsed.decisions.filter(isStoredSuggestionDecision),
      links: parsed.links.filter(isContentLink),
    };
  } catch {
    return emptyState();
  }
}

export function getSuggestionDecision(
  suggestionId: string,
  fingerprint: SourceFingerprint,
  storage?: ContentSyncStorage,
) {
  return readContentSyncState(storage).decisions.find(
    (decision) => decision.suggestionId === suggestionId && decision.fingerprint === fingerprint,
  ) ?? null;
}

export function saveSuggestionDecision(
  decision: StoredSuggestionDecision,
  storage?: ContentSyncStorage,
) {
  const state = readContentSyncState(storage);
  writeContentSyncState(
    {
      decisions: [
        ...state.decisions.filter(
          (current) => !(current.suggestionId === decision.suggestionId && current.fingerprint === decision.fingerprint),
        ),
        decision,
      ],
      links: state.links,
    },
    storage,
  );
}

export function upsertContentLink(link: ContentLink, storage?: ContentSyncStorage) {
  const state = readContentSyncState(storage);
  writeContentSyncState(
    {
      decisions: state.decisions,
      links: [...state.links.filter((current) => current.id !== link.id), link],
    },
    storage,
  );
}

function writeContentSyncState(
  payload: { decisions: StoredSuggestionDecision[]; links: ContentLink[] },
  storage?: ContentSyncStorage,
) {
  if (!storage) {
    return;
  }

  storage.setItem(CONTENT_SYNC_STORAGE_KEY, JSON.stringify({ version: 1, ...payload }));
  dispatchWorkspaceStorageEvent("content-sync");
}

function emptyState() {
  return { decisions: [] as StoredSuggestionDecision[], links: [] as ContentLink[] };
}

function isStoredSuggestionDecision(value: unknown): value is StoredSuggestionDecision {
  if (!value || typeof value !== "object") {
    return false;
  }

  const decision = value as Partial<StoredSuggestionDecision>;
  return typeof decision.suggestionId === "string"
    && typeof decision.fingerprint === "string"
    && (decision.disposition === "accepted" || decision.disposition === "dismissed" || decision.disposition === "deferred")
    && typeof decision.updatedAt === "string";
}

function isContentLink(value: unknown): value is ContentLink {
  if (!value || typeof value !== "object") {
    return false;
  }

  const link = value as Partial<ContentLink>;
  return typeof link.id === "string"
    && typeof link.sourceModuleId === "string"
    && typeof link.sourceDocumentId === "string"
    && typeof link.sourceItemId === "string"
    && typeof link.sourceFingerprint === "string"
    && typeof link.targetModuleId === "string"
    && typeof link.targetType === "string"
    && typeof link.targetRecordId === "string"
    && typeof link.createdAt === "string"
    && typeof link.updatedAt === "string";
}
