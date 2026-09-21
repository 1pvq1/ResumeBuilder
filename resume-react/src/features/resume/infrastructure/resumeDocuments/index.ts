export {
  createBlankResumeDocument,
  createResumeDocumentFromTemplate,
} from "./factories";

export {
  createResumeDocumentRecord,
  deleteResumeDocumentRecord,
  duplicateResumeDocumentRecord,
  getResumeDocumentRecord,
  isBuiltInResumeTemplateId,
  listResumeDocumentDetails,
  listResumeDocumentRecords,
  updateResumeDocumentRecord,
} from "./repository";

export {
  EARLIEST_RESUME_DOCUMENTS_STORAGE_KEY,
  getBrowserResumeDocumentsStorage,
  LEGACY_RESUME_DOCUMENTS_STORAGE_KEY,
  OLDEST_RESUME_DOCUMENTS_STORAGE_KEY,
  PREVIOUS_RESUME_DOCUMENTS_STORAGE_KEY,
  RESUME_DOCUMENTS_STORAGE_KEY,
  V6_RESUME_DOCUMENTS_STORAGE_KEY,
  VERY_OLDEST_RESUME_DOCUMENTS_STORAGE_KEY,
} from "./storage";

export type { ResumeDocumentsStorage } from "./types";
