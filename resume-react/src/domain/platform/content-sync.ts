import type { ModuleId } from "./module";
import type { ResumeSectionId } from "../resume/model";

export type DerivedContentType = "portfolio-project" | "showcase-story" | "blog-note";
export type SuggestionDisposition = "pending" | "accepted" | "dismissed" | "deferred";
export type SourceFingerprint = string;

export interface ContentLink {
  id: string;
  sourceModuleId: ModuleId;
  sourceDocumentId: string;
  sourceSectionId?: ResumeSectionId;
  sourceItemId: string;
  sourceFingerprint: SourceFingerprint;
  targetModuleId: ModuleId;
  targetType: DerivedContentType;
  targetRecordId: string;
  createdAt: string;
  updatedAt: string;
}

export interface ContentSeedSuggestion {
  id: string;
  sourceModuleId: ModuleId;
  sourceDocumentId: string;
  sourceSectionId?: ResumeSectionId;
  sourceItemId: string;
  sourceFingerprint: SourceFingerprint;
  targetModuleId: ModuleId;
  targetType: DerivedContentType;
  title: string;
  description: string;
  route: string;
  status: SuggestionDisposition;
  linkedRecordId?: string;
}

export interface ContentSyncSnapshot {
  suggestions: ContentSeedSuggestion[];
  links: ContentLink[];
  updatedAt: string;
}
