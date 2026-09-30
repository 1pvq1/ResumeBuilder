import { useEffect, useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { deleteResumeDocument, duplicateResumeDocument, listResumeDocuments } from "../application/resumeDocument.service";
import { getBrowserResumeDocumentsStorage } from "../infrastructure/resumeDocumentsRepository";
import { getSharedContentClient } from "../../../app/storage/SharedContentClient";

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
  const [storageError, setStorageError] = useState<string | null>(null);
  const notice = useMemo(() => readResumeWorkspaceNotice(location.state), [location.state]);

  function refreshDocuments() {
    setDocuments(listResumeDocuments(storage));
  }

  useEffect(() => {
    const refresh = () => setDocuments(listResumeDocuments(storage));
    window.addEventListener("storage", refresh);
    return () => window.removeEventListener("storage", refresh);
  }, [storage]);

  async function handleDelete(documentId: string) {
    if (typeof window !== "undefined" && !window.confirm("Delete this resume draft?")) {
      return;
    }

    deleteResumeDocument(documentId, storage);
    try { await getSharedContentClient()?.flush("resume-documents:v7"); refreshDocuments(); }
    catch (error) { setStorageError((error as Error).message); }
  }

  async function handleDuplicate(documentId: string) {
    const duplicate = duplicateResumeDocument(documentId, storage);

    if (!duplicate) {
      return;
    }

    try {
      await getSharedContentClient()?.flush("resume-documents:v7");
      refreshDocuments();
      navigate(`/resume/my/${duplicate.id}/edit`);
    } catch (error) { setStorageError((error as Error).message); }
  }

  return {
    documents,
    notice: storageError ?? notice,
    handleDelete,
    handleDuplicate,
  };
}
