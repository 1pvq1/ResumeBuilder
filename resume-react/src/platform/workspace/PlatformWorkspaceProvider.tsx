/* eslint-disable react-refresh/only-export-components */
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { ContentSeedSuggestion, ModuleId, ModuleReadiness, NotificationItem, PortfolioDraft, ResumeDocument, ShowcaseDraft } from "@content/types";
import { useBlogContentSource } from "@app/BlogContentSourceProvider";
import { usePortfolioContentSource } from "@app/PortfolioContentSourceProvider";
import { useShowcaseContentSource } from "@app/ShowcaseContentSourceProvider";
import type { BlogModule } from "@features/blog/application/BlogModule";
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

interface PlatformWorkspaceContextValue {
  resumeDocuments: readonly ResumeDocument[];
  portfolioDrafts: readonly PortfolioDraft[];
  showcaseDrafts: readonly ShowcaseDraft[];
  moduleReadiness: readonly ModuleReadiness[];
  notifications: readonly NotificationItem[];
  syncSuggestions: readonly ContentSeedSuggestion[];
  getModuleReadiness: (moduleId: ModuleId) => ModuleReadiness | null;
  acceptSuggestion: (suggestionId: string) => void;
  dismissSuggestion: (suggestionId: string) => void;
  deferSuggestion: (suggestionId: string) => void;
}

const PlatformWorkspaceContext = createContext<PlatformWorkspaceContextValue | undefined>(undefined);

export function PlatformWorkspaceProvider({
  blogModule,
  children,
}: {
  blogModule: BlogModule;
  children: ReactNode;
}) {
  const { state: blogState } = useBlogContentSource();
  const { state: portfolioState, projects: portfolioProjects } = usePortfolioContentSource();
  const { state: showcaseState, collections: showcaseCollections, stories: showcaseStories } = useShowcaseContentSource();
  const [, setRevision] = useState(0);

  useEffect(() => {
    if (typeof window === "undefined") {
      return undefined;
    }

    const handleWorkspaceChange = () => setRevision((current) => current + 1);
    window.addEventListener(WORKSPACE_STORAGE_EVENT, handleWorkspaceChange);
    return () => window.removeEventListener(WORKSPACE_STORAGE_EVENT, handleWorkspaceChange);
  }, []);

  const resumeStorage = getBrowserResumeDocumentsStorage();
  const portfolioDraftStorage = getBrowserPortfolioDraftsStorage();
  const showcaseDraftStorage = getBrowserShowcaseDraftsStorage();
  const contentSyncStorage = getBrowserContentSyncStorage();

  const resumeDocuments = listResumeDocumentDrafts(resumeStorage);
  const portfolioDrafts = listPortfolioDrafts(portfolioDraftStorage);
  const showcaseDrafts = listShowcaseDrafts(showcaseDraftStorage);
  const blogPosts = blogModule.queries.list();
  const syncSnapshot = useMemo(
    () => buildContentSyncSnapshot({ resumeDocuments, portfolioDrafts, showcaseDrafts, storage: contentSyncStorage }),
    [contentSyncStorage, portfolioDrafts, resumeDocuments, showcaseDrafts],
  );
  const readinessState = useMemo(
    () => buildModuleReadinessState({
      resumeDocuments,
      blogPosts,
      portfolioProjects,
      portfolioDrafts,
      showcaseCollections,
      showcaseStories,
      showcaseDrafts,
      syncSnapshot,
      blogState,
      portfolioState,
      showcaseState,
    }),
    [
      blogPosts,
      blogState,
      portfolioDrafts,
      portfolioProjects,
      portfolioState,
      resumeDocuments,
      showcaseCollections,
      showcaseDrafts,
      showcaseStories,
      showcaseState,
      syncSnapshot,
    ],
  );

  const resolveSuggestion = useCallback((suggestionId: string) => (
    syncSnapshot.suggestions.find((suggestion) => suggestion.id === suggestionId) ?? null
  ), [syncSnapshot.suggestions]);

  const acceptSuggestion = useCallback((suggestionId: string) => {
    const suggestion = resolveSuggestion(suggestionId);
    if (!suggestion) {
      return;
    }

    const now = new Date().toISOString();
    let linkedRecordId = suggestion.linkedRecordId ?? null;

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

      linkedRecordId = savePortfolioDraft(nextDraft, portfolioDraftStorage)?.id ?? nextDraft.id;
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

      linkedRecordId = saveShowcaseDraft(nextDraft, showcaseDraftStorage)?.id ?? nextDraft.id;
    }

    if (!linkedRecordId) {
      return;
    }

    upsertContentLink(createContentLink({ suggestion, targetRecordId: linkedRecordId, createdAt: now }), contentSyncStorage);
    saveSuggestionDecision(
      {
        suggestionId: suggestion.id,
        fingerprint: suggestion.sourceFingerprint,
        disposition: "accepted",
        linkedRecordId,
        updatedAt: now,
      },
      contentSyncStorage,
    );
    setRevision((current) => current + 1);
  }, [
    contentSyncStorage,
    portfolioDraftStorage,
    portfolioDrafts,
    resolveSuggestion,
    resumeDocuments,
    showcaseDraftStorage,
    showcaseDrafts,
  ]);

  const savePassiveSuggestionDecision = useCallback((suggestionId: string, disposition: "dismissed" | "deferred") => {
    const suggestion = resolveSuggestion(suggestionId);
    if (!suggestion) {
      return;
    }

    saveSuggestionDecision(
      {
        suggestionId: suggestion.id,
        fingerprint: suggestion.sourceFingerprint,
        disposition,
        updatedAt: new Date().toISOString(),
      },
      contentSyncStorage,
    );
    setRevision((current) => current + 1);
  }, [contentSyncStorage, resolveSuggestion]);

  const value = useMemo<PlatformWorkspaceContextValue>(() => ({
    resumeDocuments,
    portfolioDrafts,
    showcaseDrafts,
    moduleReadiness: readinessState.readiness,
    notifications: readinessState.notifications,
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

export function usePlatformWorkspace() {
  const context = useContext(PlatformWorkspaceContext);

  if (!context) {
    throw new Error("usePlatformWorkspace must be used inside PlatformWorkspaceProvider.");
  }

  return context;
}
