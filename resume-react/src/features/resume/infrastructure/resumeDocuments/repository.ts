import { builtInResumeTemplateIds } from "../../../../content/resumes";
import type {
  ResumeDocument,
  ResumeDocumentId,
  ResumeDocumentSummary,
  ResumeProfileId,
  ResumeTemplateId,
} from "../../../../content/types";
import {
  createBlankResumeDocument,
  createResumeDocumentFromTemplate,
  createResumeDocumentId,
} from "./factories";
import { normalizeResumeDocument } from "./normalize";
import { readStoredResumeDocuments, writeStoredResumeDocuments } from "./storage";
import type { ResumeDocumentsStorage } from "./types";

export function createResumeDocumentRecord(input?: { templateId?: ResumeTemplateId; title?: string }, storage?: ResumeDocumentsStorage) {
  const document = input?.templateId
    ? createResumeDocumentFromTemplate(input.templateId, input.title)
    : createBlankResumeDocument(input?.title);

  const documents = readStoredResumeDocuments(storage);
  writeStoredResumeDocuments([document, ...documents], storage);
  return document;
}

export function listResumeDocumentRecords(storage?: ResumeDocumentsStorage): ResumeDocumentSummary[] {
  return readStoredResumeDocuments(storage)
    .sort((left, right) => right.updatedAt.localeCompare(left.updatedAt))
    .map((document) => ({
      id: document.id,
      title: document.title,
      sourceTemplateId: document.sourceTemplateId,
      createdAt: document.createdAt,
      updatedAt: document.updatedAt,
      status: document.status,
      locale: document.locale,
      translationGroupId: document.translationGroupId,
      aboutName: document.about.name,
      targetRole: document.targetRole,
    }));
}

export function listResumeDocumentDetails(storage?: ResumeDocumentsStorage) {
  return readStoredResumeDocuments(storage);
}

export function getResumeDocumentRecord(id: ResumeDocumentId, storage?: ResumeDocumentsStorage) {
  return readStoredResumeDocuments(storage).find((document) => document.id === id) ?? null;
}

export function updateResumeDocumentRecord(
  id: ResumeDocumentId,
  nextValue: Partial<ResumeDocument> | ResumeDocument,
  storage?: ResumeDocumentsStorage,
) {
  const documents = readStoredResumeDocuments(storage);
  const currentDocument = documents.find((document) => document.id === id);

  if (!currentDocument) {
    return null;
  }

  const updatedDocument = normalizeResumeDocument({
    ...currentDocument,
    ...nextValue,
    id: currentDocument.id,
    createdAt: currentDocument.createdAt,
    updatedAt: new Date().toISOString(),
  });

  if (!updatedDocument) {
    return null;
  }

  writeStoredResumeDocuments(
    documents.map((document) => (document.id === id ? updatedDocument : document)),
    storage,
  );
  return updatedDocument;
}

export function deleteResumeDocumentRecord(id: ResumeDocumentId, storage?: ResumeDocumentsStorage) {
  const documents = readStoredResumeDocuments(storage);
  const nextDocuments = documents.filter((document) => document.id !== id);
  const deleted = nextDocuments.length !== documents.length;

  if (!deleted) {
    return false;
  }

  writeStoredResumeDocuments(nextDocuments, storage);
  return true;
}

export function duplicateResumeDocumentRecord(id: ResumeDocumentId, storage?: ResumeDocumentsStorage) {
  const currentDocument = getResumeDocumentRecord(id, storage);

  if (!currentDocument) {
    return null;
  }

  const now = new Date().toISOString();
  const duplicateDocument = normalizeResumeDocument({
    ...currentDocument,
    id: createResumeDocumentId(),
    translationGroupId: "",
    translationBaseline: {},
    title: `${currentDocument.title} Copy`,
    createdAt: now,
    updatedAt: now,
  });

  if (!duplicateDocument) {
    return null;
  }

  duplicateDocument.translationGroupId = duplicateDocument.id;

  const documents = readStoredResumeDocuments(storage);
  writeStoredResumeDocuments([duplicateDocument, ...documents], storage);
  return duplicateDocument;
}

export function isBuiltInResumeTemplateId(value: string | undefined): value is ResumeProfileId {
  return typeof value === "string" && builtInResumeTemplateIds.includes(value as ResumeProfileId);
}
