import { useEffect, useMemo, useState } from "react";
import type { ResumeDocument } from "../../../content/types";
import type { SurfaceMode } from "../resume.constants";

export type ResumeEditorCollectionId = "projects" | "experience" | "education" | "certificates";
export type ResumeEditorResponsiveLayout = "wide" | "desktop" | "compact" | "stacked";

type CollectionIndexState = Record<ResumeEditorCollectionId, number>;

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

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    const updateViewportWidth = () => setViewportWidth(window.innerWidth);
    updateViewportWidth();
    window.addEventListener("resize", updateViewportWidth);
    return () => window.removeEventListener("resize", updateViewportWidth);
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
  }, [draft]);

  const layoutMode = useMemo(
    () => deriveResponsiveLayout(viewportWidth, surfaceMode),
    [surfaceMode, viewportWidth],
  );

  const activeSkillItemIndex = activeSkillItemIndexByGroup[activeSkillGroupIndex] ?? 0;

  return {
    layoutMode,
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
