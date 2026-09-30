import type { ResumeDocument } from "./model";

export interface ResumePdfAppearanceSnapshot {
  themeId: string;
  mode: "light" | "dark";
  darkness: number;
  cyberpunk: Record<string, unknown>;
}

export interface ResumePdfExportRequest {
  schemaVersion: 7;
  document: ResumeDocument;
  preferences: ResumePdfAppearanceSnapshot;
}

export interface ResumePdfAvailability {
  available: boolean;
  message?: string;
}

export interface ResumePdfFile {
  bytes: Blob;
  filename: string;
}

export interface ResumePdfExporter {
  getAvailability(signal?: AbortSignal): Promise<ResumePdfAvailability>;
  export(request: ResumePdfExportRequest, signal?: AbortSignal): Promise<ResumePdfFile>;
}

export interface ResumePdfFileSaver {
  save(file: ResumePdfFile): void;
}
