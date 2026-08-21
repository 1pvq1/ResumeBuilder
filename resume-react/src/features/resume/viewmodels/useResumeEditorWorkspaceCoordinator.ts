import { useEffect, useMemo, useRef, useState } from "react";
import type { ResumeDocument, ResumeSectionId } from "../../../content/types";
import { resumeSectionNav } from "../config";
import type { ResumeEditorSplitDisplayMode, ResumeLookInspectorTab, ResumeLookNavigationId, SurfaceMode } from "../resume.constants";
import { defaultResumeEditorSplitDisplayMode } from "../resume.constants";

export type ResumeEditorCollectionId = "projects" | "experience" | "education" | "certificates";
export type ResumeEditorResponsiveLayout = "wide" | "desktop" | "compact" | "stacked";

type CollectionIndexState = Record<ResumeEditorCollectionId, number>;
const resumeSectionIds = resumeSectionNav.map((section) => section.id);

const defaultCollectionIndexState: CollectionIndexState = {
  projects: 0,
  experience: 0,
  education: 0,
  certificates: 0,
};

function clampIndex(index: number, length: number) {
  if (length <= 0) {
    return 0;
  }

  return Math.min(Math.max(index, 0), length - 1);
}

function deriveResponsiveLayout(width: number, surfaceMode: SurfaceMode): ResumeEditorResponsiveLayout {
  if (width >= 1600 && surfaceMode !== "preview") {
    return "wide";
  }

  if (width >= 1280) {
    return "desktop";
  }

  if (width >= 1024) {
    return "compact";
  }

  return "stacked";
}

export function resolveFocusedResumeSectionId(
  requestedSectionId: ResumeSectionId | undefined,
  draft: ResumeDocument | null,
): ResumeSectionId {
  const visibleSections = resumeSectionIds.filter((sectionId) => (draft?.sectionVisibility ? draft.sectionVisibility[sectionId] : true));

  if (!visibleSections.length) {
    return "about";
  }

  if (requestedSectionId && visibleSections.includes(requestedSectionId)) {
    return requestedSectionId;
  }

  return visibleSections[0] ?? "about";
}

export function useResumeEditorWorkspaceCoordinator(
  draft: ResumeDocument | null,
  surfaceMode: SurfaceMode,
) {
  const [viewportWidth, setViewportWidth] = useState(() =>
    typeof window === "undefined" ? 1440 : window.innerWidth,
  );
  const [collectionIndices, setCollectionIndices] = useState<CollectionIndexState>(defaultCollectionIndexState);
  const [activeSkillGroupIndex, setActiveSkillGroupIndex] = useState(0);
  const [activeSkillItemIndexByGroup, setActiveSkillItemIndexByGroup] = useState<Record<number, number>>({});
  const [splitDisplayMode, setSplitDisplayMode] = useState<ResumeEditorSplitDisplayMode>(defaultResumeEditorSplitDisplayMode);
  const [focusedSectionId, setFocusedSectionId] = useState<ResumeSectionId>("about");
  const [activePreviewTargetId, setActivePreviewTargetId] = useState<string | null>(null);
  const [lookTab, setLookTab] = useState<ResumeLookInspectorTab>("global");
  const [activeLookNavigationId, setActiveLookNavigationId] = useState<ResumeLookNavigationId>("editor-look-layout");
  const [activeLookOverrideSectionId, setActiveLookOverrideSectionId] = useState<ResumeSectionId>("about");
  const previewHighlightTimeoutRef = useRef<number | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    const updateViewportWidth = () => setViewportWidth(window.innerWidth);
    updateViewportWidth();
    window.addEventListener("resize", updateViewportWidth);
    return () => window.removeEventListener("resize", updateViewportWidth);
  }, []);

  useEffect(() => () => {
    if (previewHighlightTimeoutRef.current !== null) {
      window.clearTimeout(previewHighlightTimeoutRef.current);
    }
  }, []);

  useEffect(() => {
    if (!draft) {
      return;
    }

    setCollectionIndices((current) => ({
      projects: clampIndex(current.projects, draft.projects.length),
      experience: clampIndex(current.experience, draft.experience.length),
      education: clampIndex(current.education, draft.education.length),
      certificates: clampIndex(current.certificates, draft.certificates.length),
    }));

    setActiveSkillGroupIndex((current) => clampIndex(current, draft.skills.length));
    setActiveSkillItemIndexByGroup((current) => {
      const next: Record<number, number> = {};

      draft.skills.forEach((group, groupIndex) => {
        next[groupIndex] = clampIndex(current[groupIndex] ?? 0, group.items.length);
      });

      return next;
    });

    setFocusedSectionId((current) => resolveFocusedResumeSectionId(current, draft));
  }, [draft]);

  const layoutMode = useMemo(
    () => deriveResponsiveLayout(viewportWidth, surfaceMode),
    [surfaceMode, viewportWidth],
  );

  const activeSkillItemIndex = activeSkillItemIndexByGroup[activeSkillGroupIndex] ?? 0;
  const splitDesktopVisible = viewportWidth >= 1024;
  const canShowLookSummaryDock = viewportWidth >= 1440;
  const canUseSplitFocusMode = surfaceMode === "split" && splitDesktopVisible;
  const normalizedFocusedSectionId = resolveFocusedResumeSectionId(focusedSectionId, draft);

  function activatePreviewTarget(targetId: string | null) {
    if (previewHighlightTimeoutRef.current !== null) {
      window.clearTimeout(previewHighlightTimeoutRef.current);
      previewHighlightTimeoutRef.current = null;
    }

    setActivePreviewTargetId(targetId);
  }

  function clearPreviewTarget(delayMs = 140) {
    if (previewHighlightTimeoutRef.current !== null) {
      window.clearTimeout(previewHighlightTimeoutRef.current);
    }

    previewHighlightTimeoutRef.current = window.setTimeout(() => {
      setActivePreviewTargetId(null);
      previewHighlightTimeoutRef.current = null;
    }, delayMs);
  }

  function selectLookNavigation(navigationId: ResumeLookNavigationId) {
    setActiveLookNavigationId(navigationId);
    setLookTab(navigationId === "editor-look-section-overrides" ? "section-overrides" : "global");
  }

  return {
    layoutMode,
    splitDesktopVisible,
    canShowLookSummaryDock,
    splitDisplayMode,
    setSplitDisplayMode,
    focusedSectionId: normalizedFocusedSectionId,
    setFocusedSectionId: (sectionId: ResumeSectionId) => setFocusedSectionId(resolveFocusedResumeSectionId(sectionId, draft)),
    canUseSplitFocusMode,
    activePreviewTargetId,
    activatePreviewTarget,
    clearPreviewTarget,
    lookTab,
    setLookTab: (tab: ResumeLookInspectorTab) => {
      setLookTab(tab);
      setActiveLookNavigationId(tab === "section-overrides" ? "editor-look-section-overrides" : "editor-look-layout");
    },
    activeLookNavigationId,
    setActiveLookNavigationId,
    activeLookOverrideSectionId,
    setActiveLookOverrideSectionId: (sectionId: ResumeSectionId) => setActiveLookOverrideSectionId(resolveFocusedResumeSectionId(sectionId, draft)),
    selectLookNavigation,
    collectionIndices,
    setCollectionIndex: (collectionId: ResumeEditorCollectionId, nextIndex: number) =>
      setCollectionIndices((current) => ({
        ...current,
        [collectionId]: Math.max(0, nextIndex),
      })),
    activeSkillGroupIndex,
    setActiveSkillGroupIndex: (nextIndex: number) => setActiveSkillGroupIndex(Math.max(0, nextIndex)),
    activeSkillItemIndex,
    setActiveSkillItemIndex: (groupIndex: number, nextIndex: number) =>
      setActiveSkillItemIndexByGroup((current) => ({
        ...current,
        [groupIndex]: Math.max(0, nextIndex),
      })),
  } as const;
}
