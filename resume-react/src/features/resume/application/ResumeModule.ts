import { ResumeDocumentsRepository } from "../infrastructure/ResumeDocumentStore";
import { ResumePdfExportService } from "./ResumePdfExportService";
import { ResumeTranslationService } from "./ResumeTranslationService";

export class ResumeModule {
  readonly documents: ResumeDocumentsRepository;
  readonly pdf: ResumePdfExportService;
  readonly translation: ResumeTranslationService;

  constructor(documents: ResumeDocumentsRepository, translation: ResumeTranslationService, pdf: ResumePdfExportService) {
    this.documents = documents;
    this.translation = translation;
    this.pdf = pdf;
  }
}
