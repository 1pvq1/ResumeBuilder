import { useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { normalizeResumeProfileId } from "../../../content/resumes";
import { createResumeDocument } from "../application/resumeDocument.service";
import { getBrowserResumeDocumentsStorage } from "../infrastructure/resumeDocumentsRepository";
import { getSharedContentClient } from "../../../app/storage/SharedContentClient";

export function resolveRequestedTemplateId(templateParam: string | null) {
  return templateParam ? normalizeResumeProfileId(templateParam) ?? undefined : undefined;
}

export function useResumeCreateViewModel() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  useEffect(() => {
    const templateId = resolveRequestedTemplateId(searchParams.get("template"));
    const createdDocument = createResumeDocument(
      templateId ? { templateId } : undefined,
      getBrowserResumeDocumentsStorage(),
    );

    void getSharedContentClient()?.flush("resume-documents:v7")
      .then(() => navigate(`/resume/my/${createdDocument.id}/edit`, { replace: true }))
      .catch((error: unknown) => navigate("/resume", { replace: true, state: { resumeNotice: `Could not save the new draft: ${String(error)}` } }));
  }, [navigate, searchParams]);
}
