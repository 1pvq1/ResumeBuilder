import { getResumeProfile, normalizeResumeProfileId } from "../../../content/resumes";
import { loadResumeDocument } from "../application/resumeDocument.service";
import { getBrowserResumeDocumentsStorage } from "../infrastructure/resumeDocumentsRepository";
import { toRenderableDocument, toRenderableProfile } from "../mappers/resumeRender.mapper";
import { missingResumeNotice } from "./useResumeDocumentViewerViewModel";

export function useResumePrintViewModel(input: { kind: "template"; profileId?: string } | { kind: "document"; resumeId?: string }) {
  if (input.kind === "template") {
    const normalizedProfileId = normalizeResumeProfileId(input.profileId);

    if (!normalizedProfileId) {
      return { redirectTo: "/resume/general/print", redirectState: null };
    }

    if (input.profileId && input.profileId !== normalizedProfileId) {
      return { redirectTo: `/resume/${normalizedProfileId}/print`, redirectState: null };
    }

    const profile = getResumeProfile(normalizedProfileId);

    if (!profile) {
      return { redirectTo: "/resume/general/print", redirectState: null };
    }

    return {
      redirectTo: null,
      redirectState: null,
      backHref: `/resume/${profile.id}`,
      resume: toRenderableProfile(profile),
    };
  }

  const document = input.resumeId ? loadResumeDocument(input.resumeId, getBrowserResumeDocumentsStorage()) : null;

  if (!document) {
    return {
      redirectTo: "/resume",
      redirectState: { resumeNotice: missingResumeNotice },
    };
  }

  return {
    redirectTo: null,
    redirectState: null,
    backHref: `/resume/my/${document.id}`,
    resume: toRenderableDocument(document),
  };
}
