import type { ResumeDocument, ResumeLocale, ResumeTemplateId, ResumeTranslationSection } from "../../../domain/resume/model";
import type { ResumeTextTranslator } from "../../../domain/resume/translation";
import { applyResumeTranslationSegments, collectResumeTranslationSegments } from "../domain/translationSegments";
import { mergeTranslatedResume } from "../domain/translationMerge";
import { ResumeDocumentsRepository } from "../infrastructure/ResumeDocumentStore";

export interface ResumeTranslationResult {
  document: ResumeDocument;
  preservedSections: ResumeTranslationSection[];
}

export class ResumeTranslationService {
  private readonly documents: ResumeDocumentsRepository;
  private readonly translator: ResumeTextTranslator;
  private readonly now: () => string;
  private readonly createId: () => string;
  private readonly createFromTemplate: (id: ResumeTemplateId) => ResumeDocument;
  private readonly afterCommit: () => Promise<void>;

  constructor(
    documents: ResumeDocumentsRepository,
    translator: ResumeTextTranslator,
    now: () => string,
    createId: () => string,
    createFromTemplate: (id: ResumeTemplateId) => ResumeDocument,
    afterCommit: () => Promise<void> = async () => undefined,
  ) {
    this.documents = documents;
    this.translator = translator;
    this.now = now;
    this.createId = createId;
    this.createFromTemplate = createFromTemplate;
    this.afterCommit = afterCommit;
  }

  async translateTemplate(templateId: ResumeTemplateId, signal?: AbortSignal): Promise<ResumeTranslationResult> {
    const source = this.createFromTemplate(templateId);
    source.locale = "en";
    source.translationGroupId = source.id;
    source.translationBaseline = {};
    const translated = await this.requestTranslation(source, "zh", signal);
    const result = this.createTarget(source, translated, "zh");
    this.documents.commit((documents) => ({ documents: [result.document, source, ...documents], result: undefined }));
    await this.afterCommit();
    return result;
  }

  async translateDocument(sourceId: string, targetLocale: ResumeLocale, signal?: AbortSignal): Promise<ResumeTranslationResult> {
    const source = this.documents.get(sourceId);
    if (!source) throw new Error("The source resume could not be found.");
    if (source.locale === targetLocale) throw new Error("This resume is already in the selected language.");
    const sourceSnapshot = JSON.stringify(source);
    const translated = await this.requestTranslation(source, targetLocale, signal);

    const result = this.documents.commit((documents) => {
      const latestSource = documents.find((document) => document.id === sourceId);
      if (!latestSource || JSON.stringify(latestSource) !== sourceSnapshot) {
        throw new Error("The source resume changed during translation. Please try again.");
      }
      const target = documents.find((document) => document.translationGroupId === source.translationGroupId && document.locale === targetLocale);
      const result = this.createTarget(source, translated, targetLocale, target);
      return {
        documents: target
          ? documents.map((document) => document.id === target.id ? result.document : document)
          : [result.document, ...documents],
        result,
      };
    });
    await this.afterCommit();
    return result;
  }

  private async requestTranslation(source: ResumeDocument, targetLocale: ResumeLocale, signal?: AbortSignal): Promise<ResumeDocument> {
    const segments = collectResumeTranslationSegments(source);
    if (!Object.keys(segments).length) return source;
    const result = await this.translator.translate({ sourceLocale: source.locale, targetLocale, segments }, signal);
    if (!result || !result.segments || typeof result.segments !== "object" || Array.isArray(result.segments)) {
      throw new Error("The translation service returned an invalid response.");
    }
    return applyResumeTranslationSegments(source, result.segments);
  }

  private createTarget(source: ResumeDocument, translated: ResumeDocument, targetLocale: ResumeLocale, target?: ResumeDocument): ResumeTranslationResult {
    const result = mergeTranslatedResume(source, translated, targetLocale, target);
    const timestamp = this.now();
    result.document.id = target?.id ?? this.createId();
    result.document.createdAt = target?.createdAt ?? timestamp;
    result.document.updatedAt = timestamp;
    return result;
  }
}
