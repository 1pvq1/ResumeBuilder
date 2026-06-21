import { loadResumeDocument } from "../application/resumeDocument.service";
import { getBrowserResumeDocumentsStorage } from "../infrastructure/resumeDocumentsRepository";
import { toRenderableDocument } from "../mappers/resumeRender.mapper";

export const missingResumeNotice = "The requested resume draft could not be found.";

export function useResumeDocumentViewerViewModel(resumeId?: string) {
  const document = resumeId ? loadResumeDocument(resumeId, getBrowserResumeDocumentsStorage()) : null;

  if (!document) {
    return {
      redirectTo: "/resume",
      redirectState: { resumeNotice: missingResumeNotice },
    };
  }

  return {
    redirectTo: null,
    redirectState: null,
    document,
    resume: toRenderableDocument(document),
  };
}
