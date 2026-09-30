import { createResumeDocumentFromTemplate, createResumeDocumentId } from "../infrastructure/resumeDocuments/factories";
import { getBrowserResumeDocumentsStorage } from "../infrastructure/resumeDocuments/storage";
import { HttpTranslationGateway } from "../infrastructure/HttpTranslationGateway";
import { BrowserResumePdfFileSaver } from "../infrastructure/BrowserResumePdfFileSaver";
import { HttpResumePdfGateway } from "../infrastructure/HttpResumePdfGateway";
import { ResumeDocumentsRepository } from "../infrastructure/ResumeDocumentStore";
import { ResumeModule } from "./ResumeModule";
import { ResumePdfExportService } from "./ResumePdfExportService";
import { ResumeTranslationService } from "./ResumeTranslationService";
import { getSharedContentClient } from "../../../app/storage/SharedContentClient";

export function createResumeModule(storage = getBrowserResumeDocumentsStorage(), fetcher: typeof fetch = (...args) => fetch(...args)): ResumeModule {
  if (!storage) throw new Error("Resume storage is unavailable.");
  const documents = new ResumeDocumentsRepository(storage);
  const gateway = new HttpTranslationGateway(fetcher, "/api/resume/translate");
  const pdfGateway = new HttpResumePdfGateway(fetcher, "/api/resume/pdf");
  return new ResumeModule(
    documents,
    new ResumeTranslationService(
      documents,
      gateway,
      () => new Date().toISOString(),
      createResumeDocumentId,
      createResumeDocumentFromTemplate,
      async () => { await getSharedContentClient()?.flush("resume-documents:v7"); },
    ),
    new ResumePdfExportService(
      pdfGateway,
      new BrowserResumePdfFileSaver(document, URL, (callback) => window.setTimeout(callback, 60_000)),
    ),
  );
}

export const resumeModule = createResumeModule();
