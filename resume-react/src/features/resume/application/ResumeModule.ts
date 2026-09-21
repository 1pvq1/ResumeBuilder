import { ResumeDocumentsRepository } from "../infrastructure/ResumeDocumentStore";
import { ResumeTranslationService } from "./ResumeTranslationService";

export class ResumeModule {
  readonly documents: ResumeDocumentsRepository;
  readonly translation: ResumeTranslationService;

  constructor(documents: ResumeDocumentsRepository, translation: ResumeTranslationService) {
    this.documents = documents;
    this.translation = translation;
  }
}
