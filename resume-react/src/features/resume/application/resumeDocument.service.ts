import type { ResumeDocument, ResumeDocumentId, ResumeTemplateId } from "../../../content/types";
import {
  createBlankResumeDocument,
  createResumeDocumentFromTemplate,
  createResumeDocumentRecord,
  deleteResumeDocumentRecord,
  duplicateResumeDocumentRecord,
  getResumeDocumentRecord,
  listResumeDocumentDetails,
  listResumeDocumentRecords,
  updateResumeDocumentRecord,
  type ResumeDocumentsStorage,
} from "../infrastructure/resumeDocumentsRepository";

export function listResumeDocuments(storage?: ResumeDocumentsStorage) {
  return listResumeDocumentRecords(storage);
}

export function listResumeDocumentDrafts(storage?: ResumeDocumentsStorage) {
  return listResumeDocumentDetails(storage);
}

export function loadResumeDocument(resumeId: ResumeDocumentId, storage?: ResumeDocumentsStorage) {
  return getResumeDocumentRecord(resumeId, storage);
}

export function createResumeDocument(input?: { templateId?: ResumeTemplateId; title?: string }, storage?: ResumeDocumentsStorage) {
  return createResumeDocumentRecord(input, storage);
}

export function createBlankResume(title?: string) {
  return createBlankResumeDocument(title);
}

export function createResumeFromTemplate(templateId: ResumeTemplateId, title?: string) {
  return createResumeDocumentFromTemplate(templateId, title);
}

export function saveResumeDocument(
  resumeId: ResumeDocumentId,
  nextValue: Partial<ResumeDocument> | ResumeDocument,
  storage?: ResumeDocumentsStorage,
) {
  return updateResumeDocumentRecord(resumeId, nextValue, storage);
}

export function duplicateResumeDocument(resumeId: ResumeDocumentId, storage?: ResumeDocumentsStorage) {
  return duplicateResumeDocumentRecord(resumeId, storage);
}

export function deleteResumeDocument(resumeId: ResumeDocumentId, storage?: ResumeDocumentsStorage) {
  return deleteResumeDocumentRecord(resumeId, storage);
}
