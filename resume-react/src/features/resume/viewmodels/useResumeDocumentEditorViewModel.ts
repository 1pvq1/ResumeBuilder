import { useEffect, useRef, useState } from "react";
import type { ResumeDocument, ResumeSectionAppearanceOverride, ResumeSectionId } from "../../../content/types";
import { deleteResumeDocument, duplicateResumeDocument, loadResumeDocument, saveResumeDocument } from "../application/resumeDocument.service";
import { getBrowserResumeDocumentsStorage } from "../infrastructure/resumeDocumentsRepository";
import { toRenderableDocument } from "../mappers/resumeRender.mapper";
import type { EditorMode, SaveState, SurfaceMode } from "../resume.constants";
import { createDefaultResumeDocumentDesignSettings } from "../resumeDesign";
import { defaultResumeEditorMode, defaultResumeEditorSurfaceMode } from "../resume.constants";
import { missingResumeNotice } from "./useResumeDocumentViewerViewModel";
import type { ResumeDesignSettings } from "../../../content/types";
import { getSharedContentClient } from "../../../app/storage/SharedContentClient";

export type DraftUpdater = (update: (current: ResumeDocument) => ResumeDocument) => void;

export function moveItem<T>(items: T[], index: number, direction: -1 | 1) {
  const nextIndex = index + direction;

  if (nextIndex < 0 || nextIndex >= items.length) {
    return items;
  }

  const nextItems = [...items];
  const [currentItem] = nextItems.splice(index, 1);
  nextItems.splice(nextIndex, 0, currentItem);
  return nextItems;
}

export function replaceItem<T>(items: T[], index: number, item: T) {
  return items.map((currentItem, currentIndex) => (currentIndex === index ? item : currentItem));
}

export function removeItem<T>(items: T[], index: number) {
  return items.filter((_, currentIndex) => currentIndex !== index);
}

export function updateStringList(items: string[], index: number, value: string) {
  return replaceItem(items, index, value);
}

export function deriveResumeSaveState(currentSnapshot: string, lastSavedSnapshot: string): SaveState {
  return currentSnapshot === lastSavedSnapshot ? "saved" : "unsaved";
}

export function updateResumeDesignSetting<K extends keyof ResumeDesignSettings>(
  current: ResumeDesignSettings,
  key: K,
  value: ResumeDesignSettings[K],
) {
  return {
    ...current,
    [key]: value,
  };
}

export function updateResumeSectionAppearanceOverride(
  current: ResumeDesignSettings,
  sectionId: ResumeSectionId,
  patch: Partial<ResumeSectionAppearanceOverride>,
) {
  const currentOverride = current.sectionAppearanceOverrides[sectionId] ?? {};
  const nextOverride = Object.fromEntries(
    Object.entries({
      ...currentOverride,
      ...patch,
    }).filter(([, value]) => value !== undefined),
  ) as ResumeSectionAppearanceOverride;

  const nextOverrides = { ...current.sectionAppearanceOverrides };

  if (Object.keys(nextOverride).length) {
    nextOverrides[sectionId] = nextOverride;
  } else {
    delete nextOverrides[sectionId];
  }

  return {
    ...current,
    sectionAppearanceOverrides: nextOverrides,
  };
}

export function useResumeDocumentEditorViewModel(resumeId: string | undefined, navigate: (to: string, options?: { replace?: boolean; state?: { resumeNotice: string } }) => void) {
  const storage = getBrowserResumeDocumentsStorage();
  const initialDocument = resumeId ? loadResumeDocument(resumeId, storage) : null;
  const [draft, setDraft] = useState<ResumeDocument | null>(() => initialDocument);
  const saveGenerationRef = useRef(0);
  const [surfaceMode, setSurfaceMode] = useState<SurfaceMode>(defaultResumeEditorSurfaceMode);
  const [editorMode, setEditorMode] = useState<EditorMode>(defaultResumeEditorMode);
  const [savePhase, setSavePhase] = useState<"idle" | "saving">("idle");
  const [lastSavedSnapshot, setLastSavedSnapshot] = useState(() => initialDocument ? JSON.stringify(initialDocument) : "");
  const currentSnapshot = draft ? JSON.stringify(draft) : "";
  const saveState: SaveState = savePhase === "saving"
    ? "saving"
    : deriveResumeSaveState(currentSnapshot, lastSavedSnapshot);
  const missing = !initialDocument;

  useEffect(() => {
    const reload = () => {
      if (!resumeId) return;
      const latest = loadResumeDocument(resumeId, storage);
      if (!latest) return;
      saveGenerationRef.current += 1;
      setDraft(latest);
      setLastSavedSnapshot(JSON.stringify(latest));
      setSavePhase("idle");
    };
    window.addEventListener("shared-content-handoff", reload);
    return () => window.removeEventListener("shared-content-handoff", reload);
  }, [resumeId, storage]);

  useEffect(() => {
    if (!draft || !lastSavedSnapshot) {
      return;
    }

    const nextSaveState = deriveResumeSaveState(currentSnapshot, lastSavedSnapshot);

    if (nextSaveState === "saved") {
      return;
    }

    const generation = saveGenerationRef.current;
    const timeoutId = window.setTimeout(async () => {
      if (generation !== saveGenerationRef.current) return;
      setSavePhase("saving");
      const savedDocument = saveResumeDocument(draft.id, draft, storage);

      if (!savedDocument) {
        setSavePhase("idle");
        return;
      }

      try {
        await getSharedContentClient()?.flush("resume-documents:v7");
        if (generation !== saveGenerationRef.current) return;
        const savedSnapshot = JSON.stringify(savedDocument);
        setDraft(savedDocument);
        setLastSavedSnapshot(savedSnapshot);
      } catch { /* The draft remains unsaved and may be retried. */ }
      finally { setSavePhase("idle"); }
    }, 320);

    return () => window.clearTimeout(timeoutId);
  }, [currentSnapshot, draft, lastSavedSnapshot, storage]);

  async function flushDraft() {
    saveGenerationRef.current += 1;
    const current = draft;
    if (!current) return;
    const saved = saveResumeDocument(current.id, current, storage);
    if (saved) {
      await getSharedContentClient()?.flush("resume-documents:v7");
      setDraft(saved);
      setLastSavedSnapshot(JSON.stringify(saved));
      setSavePhase("idle");
    }
  }

  function updateDraft(update: (current: ResumeDocument) => ResumeDocument) {
    setDraft((current) => (current ? update(current) : current));
  }

  function toggleSection(sectionId: ResumeSectionId) {
    updateDraft((current) => ({
      ...current,
      sectionVisibility: {
        ...current.sectionVisibility,
        [sectionId]: !current.sectionVisibility[sectionId],
      },
    }));
  }

  function updateDesign<K extends keyof ResumeDesignSettings>(key: K, value: ResumeDesignSettings[K]) {
    updateDraft((current) => ({
      ...current,
      design: updateResumeDesignSetting(current.design, key, value),
    }));
  }

  function resetDesign() {
    updateDraft((current) => ({
      ...current,
      design: createDefaultResumeDocumentDesignSettings(),
    }));
  }

  function updateSectionAppearance(sectionId: ResumeSectionId, patch: Partial<ResumeSectionAppearanceOverride>) {
    updateDraft((current) => ({
      ...current,
      design: updateResumeSectionAppearanceOverride(current.design, sectionId, patch),
    }));
  }

  function resetSectionAppearance(sectionId: ResumeSectionId) {
    updateDraft((current) => ({
      ...current,
      design: updateResumeSectionAppearanceOverride(current.design, sectionId, {
        iconProvider: undefined,
        tagDisplayMode: undefined,
        tagIconProvider: undefined,
      }),
    }));
  }

  async function handleDuplicate() {
    if (!draft) {
      return;
    }

    const duplicate = duplicateResumeDocument(draft.id, storage);

    if (!duplicate) {
      return;
    }

    try { await getSharedContentClient()?.flush("resume-documents:v7"); navigate(`/resume/my/${duplicate.id}/edit`); }
    catch { setSavePhase("idle"); }
  }

  async function handleDelete() {
    if (!draft) {
      return;
    }

    if (typeof window !== "undefined" && !window.confirm("Delete this resume draft?")) {
      return;
    }

    deleteResumeDocument(draft.id, storage);
    try {
      await getSharedContentClient()?.flush("resume-documents:v7");
      navigate("/resume", { replace: true, state: { resumeNotice: "Resume draft deleted." } });
    } catch { setSavePhase("idle"); }
  }

  if (missing) {
    return {
      redirectTo: "/resume",
      redirectState: { resumeNotice: missingResumeNotice },
      draft: null,
      previewResume: null,
      surfaceMode,
      setSurfaceMode,
      editorMode,
      setEditorMode,
      saveState,
      updateDraft,
      toggleSection,
      updateDesign,
      updateSectionAppearance,
      resetDesign,
      resetSectionAppearance,
      handleDuplicate,
      handleDelete,
      flushDraft,
    } as const;
  }

  return {
    redirectTo: null,
    redirectState: null,
    draft,
    previewResume: draft ? toRenderableDocument(draft) : null,
    surfaceMode,
    setSurfaceMode,
    editorMode,
    setEditorMode,
    saveState,
    updateDraft,
    toggleSection,
    updateDesign,
    updateSectionAppearance,
    resetDesign,
    resetSectionAppearance,
    handleDuplicate,
    handleDelete,
    flushDraft,
  } as const;
}
