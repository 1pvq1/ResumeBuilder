import { useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { normalizeResumeProfileId } from "../../../content/resumes";
import { createResumeDocument } from "../application/resumeDocument.service";
import { getBrowserResumeDocumentsStorage } from "../infrastructure/resumeDocumentsRepository";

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

    navigate(`/resume/my/${createdDocument.id}/edit`, { replace: true });
  }, [navigate, searchParams]);
}
