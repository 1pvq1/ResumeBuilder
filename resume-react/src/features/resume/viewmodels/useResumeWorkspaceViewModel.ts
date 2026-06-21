import { useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { deleteResumeDocument, duplicateResumeDocument, listResumeDocuments } from "../application/resumeDocument.service";
import { getBrowserResumeDocumentsStorage } from "../infrastructure/resumeDocumentsRepository";

export function readResumeWorkspaceNotice(locationState: unknown) {
  if (!locationState || typeof locationState !== "object") {
    return null;
  }

  return "resumeNotice" in locationState && typeof locationState.resumeNotice === "string"
    ? locationState.resumeNotice
    : null;
}

export function useResumeWorkspaceViewModel() {
  const location = useLocation();
  const navigate = useNavigate();
  const storage = getBrowserResumeDocumentsStorage();
  const [documents, setDocuments] = useState(() => listResumeDocuments(storage));
  const notice = useMemo(() => readResumeWorkspaceNotice(location.state), [location.state]);

  function refreshDocuments() {
    setDocuments(listResumeDocuments(storage));
  }

  function handleDelete(documentId: string) {
    if (typeof window !== "undefined" && !window.confirm("Delete this resume draft?")) {
      return;
    }

    deleteResumeDocument(documentId, storage);
    refreshDocuments();
  }

  function handleDuplicate(documentId: string) {
    const duplicate = duplicateResumeDocument(documentId, storage);

    if (!duplicate) {
      return;
    }

    refreshDocuments();
    navigate(`/resume/my/${duplicate.id}/edit`);
  }

  return {
    documents,
    notice,
    handleDelete,
    handleDuplicate,
  };
}
