import type { ResumeDocument } from "../../../../content/types";

export interface ResumeDocumentsStorage {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem?: (key: string) => void;
}

export interface StoredResumeDocumentsPayload {
  version: 7;
  documents: ResumeDocument[];
}

export interface V6StoredResumeDocumentsPayload {
  version: 6;
  documents: ResumeDocument[];
}

export interface PreviousStoredResumeDocumentsPayload {
  version: 5;
  documents: ResumeDocument[];
}

export interface LegacyStoredResumeDocumentsPayload {
  version: 4;
  documents: ResumeDocument[];
}

export interface EarliestStoredResumeDocumentsPayload {
  version: 3;
  documents: ResumeDocument[];
}

export interface OldestStoredResumeDocumentsPayload {
  version: 2;
  documents: ResumeDocument[];
}

export interface VeryOldestStoredResumeDocumentsPayload {
  version: 1;
  documents: Array<Omit<ResumeDocument, "design">>;
}
