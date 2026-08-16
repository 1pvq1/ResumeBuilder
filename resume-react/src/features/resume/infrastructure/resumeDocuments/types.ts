import type { ResumeDocument } from "../../../../content/types";

export interface ResumeDocumentsStorage {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem?: (key: string) => void;
}

export interface StoredResumeDocumentsPayload {
  version: 4;
  documents: ResumeDocument[];
}

export interface PreviousStoredResumeDocumentsPayload {
  version: 3;
  documents: ResumeDocument[];
}

export interface LegacyStoredResumeDocumentsPayload {
  version: 2;
  documents: ResumeDocument[];
}

export interface EarliestStoredResumeDocumentsPayload {
  version: 1;
  documents: Array<Omit<ResumeDocument, "design">>;
}
