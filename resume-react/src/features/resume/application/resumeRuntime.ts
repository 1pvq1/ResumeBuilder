import { createResumeDocumentFromTemplate, createResumeDocumentId } from "../infrastructure/resumeDocuments/factories";
import { getBrowserResumeDocumentsStorage } from "../infrastructure/resumeDocuments/storage";
import { HttpTranslationGateway } from "../infrastructure/HttpTranslationGateway";
import { ResumeDocumentsRepository } from "../infrastructure/ResumeDocumentStore";
import { ResumeModule } from "./ResumeModule";
import { ResumeTranslationService } from "./ResumeTranslationService";

export function createResumeModule(storage = getBrowserResumeDocumentsStorage(), fetcher: typeof fetch = (...args) => fetch(...args)): ResumeModule {
  if (!storage) throw new Error("Resume storage is unavailable.");
  const documents = new ResumeDocumentsRepository(storage);
  const gateway = new HttpTranslationGateway(fetcher, "/api/resume/translate");
  return new ResumeModule(documents, new ResumeTranslationService(
    documents,
    gateway,
    () => new Date().toISOString(),
    createResumeDocumentId,
    createResumeDocumentFromTemplate,
  ));
}

export const resumeModule = createResumeModule();
