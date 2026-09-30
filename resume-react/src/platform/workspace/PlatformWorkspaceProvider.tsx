import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { listResumeDocumentDrafts } from "@features/resume/application/resumeDocument.service";
import { getBrowserResumeDocumentsStorage } from "@features/resume/infrastructure/resumeDocumentsRepository";
import {
  getBrowserPortfolioDraftsStorage,
  listPortfolioDrafts,
  savePortfolioDraft,
} from "@features/portfolio/infrastructure/portfolioDraftsRepository";
import {
  getBrowserShowcaseDraftsStorage,
  listShowcaseDrafts,
  saveShowcaseDraft,
} from "@features/showcase/infrastructure/showcaseDraftsRepository";
import { buildContentSyncSnapshot, createContentLink, derivePortfolioDraftFromSuggestion, deriveShowcaseDraftFromSuggestion } from "@app/workspace/contentSync";
import {
  getBrowserContentSyncStorage,
  saveSuggestionDecision,
  upsertContentLink,
} from "@app/workspace/contentSyncStorage";
import { WORKSPACE_STORAGE_EVENT } from "@app/workspace/storageEvents";
import { buildModuleReadinessState } from "@app/workspace/moduleReadiness";
import { PlatformWorkspaceContext, type PlatformWorkspaceContextValue } from "./platformWorkspace.context";
import { getWorkspaceCatalogSnapshot, subscribeWorkspaceCatalog } from "./workspaceCatalog";
import { StagedContentStorage } from "@app/storage/StagedContentStorage";
import { getSharedContentClient, getSharedContentStorage } from "@app/storage/SharedContentClient";

export function PlatformWorkspaceProvider({ children }: { children: ReactNode }) {
  const [revision, setRevision] = useState(0);
  const [storageError, setStorageError] = useState<string | null>(null);
  const catalog = useSyncExternalStore(
    subscribeWorkspaceCatalog,
    getWorkspaceCatalogSnapshot,
    getWorkspaceCatalogSnapshot,
  );

  useEffect(() => {
    if (typeof window === "undefined") {
      return undefined;
    }

    const handleWorkspaceChange = () => setRevision((current) => current + 1);
    window.addEventListener(WORKSPACE_STORAGE_EVENT, handleWorkspaceChange);
    return () => window.removeEventListener(WORKSPACE_STORAGE_EVENT, handleWorkspaceChange);
  }, []);

  const [resumeStorage] = useState(() => getBrowserResumeDocumentsStorage());
  const [portfolioDraftStorage] = useState(() => getBrowserPortfolioDraftsStorage());
  const [showcaseDraftStorage] = useState(() => getBrowserShowcaseDraftsStorage());
  const [contentSyncStorage] = useState(() => getBrowserContentSyncStorage());
  const { resumeDocuments, portfolioDrafts, showcaseDrafts } = useMemo(() => {
    void revision;
    return {
      resumeDocuments: listResumeDocumentDrafts(resumeStorage),
      portfolioDrafts: listPortfolioDrafts(portfolioDraftStorage),
      showcaseDrafts: listShowcaseDrafts(showcaseDraftStorage),
    };
  }, [portfolioDraftStorage, resumeStorage, revision, showcaseDraftStorage]);
  const syncSnapshot = useMemo(
    () => buildContentSyncSnapshot({ resumeDocuments, portfolioDrafts, showcaseDrafts, storage: contentSyncStorage }),
    [contentSyncStorage, portfolioDrafts, resumeDocuments, showcaseDrafts],
  );
  const readinessState = useMemo(
    () => buildModuleReadinessState({
      resumeDocuments,
      blogPosts: catalog.blogPosts,
      portfolioProjects: catalog.portfolioProjects,
      portfolioDrafts,
      showcaseCollections: catalog.showcaseCollections,
      showcaseStories: catalog.showcaseStories,
      showcaseDrafts,
      syncSnapshot,
      blogState: catalog.blogState,
      portfolioState: catalog.portfolioState,
      showcaseState: catalog.showcaseState,
    }),
    [
      catalog,
      portfolioDrafts,
      resumeDocuments,
      showcaseDrafts,
      syncSnapshot,
    ],
  );

  const resolveSuggestion = useCallback((suggestionId: string) => (
    syncSnapshot.suggestions.find((suggestion) => suggestion.id === suggestionId) ?? null
  ), [syncSnapshot.suggestions]);

  const acceptSuggestion = useCallback(async (suggestionId: string) => {
    const suggestion = resolveSuggestion(suggestionId);
    if (!suggestion) {
      return;
    }

    const now = new Date().toISOString();
    let linkedRecordId = suggestion.linkedRecordId ?? null;
    const staged = new StagedContentStorage(getSharedContentStorage() ?? window.localStorage);

    if (suggestion.targetType === "portfolio-project") {
      const existingLinkedDraft = suggestion.linkedRecordId
        ? portfolioDrafts.find((draft) => draft.id === suggestion.linkedRecordId)
        : null;
      const existingBySource = portfolioDrafts.find((draft) =>
        draft.sourceResumeDocumentId === suggestion.sourceDocumentId
        && draft.sourceResumeItemId === suggestion.sourceItemId,
      );
      const nextDraft = existingLinkedDraft
        ?? existingBySource
        ?? derivePortfolioDraftFromSuggestion(suggestion, resumeDocuments, portfolioDrafts, now);

      if (!nextDraft) {
        return;
      }

      linkedRecordId = savePortfolioDraft(nextDraft, staged)?.id ?? nextDraft.id;
    }

    if (suggestion.targetType === "showcase-story") {
      const existingLinkedDraft = suggestion.linkedRecordId
        ? showcaseDrafts.find((draft) => draft.id === suggestion.linkedRecordId)
        : null;
      const existingBySource = showcaseDrafts.find((draft) =>
        draft.sourceResumeDocumentId === suggestion.sourceDocumentId
        && draft.sourceResumeItemId === suggestion.sourceItemId,
      );
      const nextDraft = existingLinkedDraft
        ?? existingBySource
        ?? deriveShowcaseDraftFromSuggestion(suggestion, resumeDocuments, showcaseDrafts);

      if (!nextDraft) {
        return;
      }

      linkedRecordId = saveShowcaseDraft(nextDraft, staged)?.id ?? nextDraft.id;
    }

    if (!linkedRecordId) {
      return;
    }

    upsertContentLink(createContentLink({ suggestion, targetRecordId: linkedRecordId, createdAt: now }), staged);
    saveSuggestionDecision(
      {
        suggestionId: suggestion.id,
        fingerprint: suggestion.sourceFingerprint,
        disposition: "accepted",
        linkedRecordId,
        updatedAt: now,
      },
      staged,
    );
    try {
      await getSharedContentClient()?.transaction(staged.values());
      setStorageError(null);
      setRevision((current) => current + 1);
    } catch (error) { setStorageError((error as Error).message); }
  }, [
    portfolioDrafts,
    resolveSuggestion,
    resumeDocuments,
    showcaseDrafts,
  ]);

  const savePassiveSuggestionDecision = useCallback(async (suggestionId: string, disposition: "dismissed" | "deferred") => {
    const suggestion = resolveSuggestion(suggestionId);
    if (!suggestion) {
      return;
    }

    const staged = new StagedContentStorage(getSharedContentStorage() ?? window.localStorage);
    saveSuggestionDecision(
      {
        suggestionId: suggestion.id,
        fingerprint: suggestion.sourceFingerprint,
        disposition,
        updatedAt: new Date().toISOString(),
      },
      staged,
    );
    try {
      await getSharedContentClient()?.transaction(staged.values());
      setStorageError(null);
      setRevision((current) => current + 1);
    } catch (error) { setStorageError((error as Error).message); }
  }, [resolveSuggestion]);

  const value = useMemo<PlatformWorkspaceContextValue>(() => ({
    resumeDocuments,
    portfolioDrafts,
    showcaseDrafts,
    moduleReadiness: readinessState.readiness,
    notifications: storageError ? [{ id: "shared-storage-error", moduleId: "resume", category: "system", title: "Shared storage error", detail: storageError, route: "/resume", severity: "warning" }, ...readinessState.notifications] : readinessState.notifications,
    syncSuggestions: syncSnapshot.suggestions,
    getModuleReadiness: (moduleId) => readinessState.readiness.find((entry) => entry.moduleId === moduleId) ?? null,
    acceptSuggestion,
    dismissSuggestion: (suggestionId) => savePassiveSuggestionDecision(suggestionId, "dismissed"),
    deferSuggestion: (suggestionId) => savePassiveSuggestionDecision(suggestionId, "deferred"),
  }), [
    acceptSuggestion,
    portfolioDrafts,
    readinessState.notifications,
    readinessState.readiness,
    storageError,
    resumeDocuments,
    savePassiveSuggestionDecision,
    showcaseDrafts,
    syncSnapshot.suggestions,
  ]);

  return (
    <PlatformWorkspaceContext.Provider value={value}>
      {children}
    </PlatformWorkspaceContext.Provider>
  );
}
