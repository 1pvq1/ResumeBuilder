import type { ResumeDocument, ResumeLocale, ResumeTranslationSection } from "../../../domain/resume/model";
import { copyResumeSection, snapshotResumeSection, translationSections } from "./translationSegments";

export interface TranslationMergeResult {
  document: ResumeDocument;
  preservedSections: ResumeTranslationSection[];
}

export function mergeTranslatedResume(source: ResumeDocument, translated: ResumeDocument, targetLocale: ResumeLocale, target?: ResumeDocument): TranslationMergeResult {
  const next: ResumeDocument = target
    ? JSON.parse(JSON.stringify(target)) as ResumeDocument
    : JSON.parse(JSON.stringify(source)) as ResumeDocument;
  const preservedSections: ResumeTranslationSection[] = [];
  next.locale = targetLocale;
  next.translationGroupId = source.translationGroupId;
  next.translationBaseline = { ...next.translationBaseline };

  for (const section of translationSections) {
    if (target && target.translationBaseline[section] !== snapshotResumeSection(target, section)) {
      preservedSections.push(section);
      continue;
    }
    copyResumeSection(next, translated, section);
    next.translationBaseline[section] = snapshotResumeSection(next, section);
  }
  return { document: next, preservedSections };
}
