import type { ResumeDocument } from "../../../domain/resume/model";
import { readStoredResumeDocuments, writeStoredResumeDocuments } from "./resumeDocuments/storage";
import type { ResumeDocumentsStorage } from "./resumeDocuments/types";

export class ResumeDocumentsRepository {
  private readonly storage: ResumeDocumentsStorage;

  constructor(storage: ResumeDocumentsStorage) {
    this.storage = storage;
  }

  list(): ResumeDocument[] {
    return readStoredResumeDocuments(this.storage);
  }

  get(id: string): ResumeDocument | null {
    return this.list().find((document) => document.id === id) ?? null;
  }

  commit<T>(update: (documents: ResumeDocument[]) => { documents: ResumeDocument[]; result: T }): T {
    const { documents, result } = update(this.list());
    writeStoredResumeDocuments(documents, this.storage);
    return result;
  }
}
