import { useEffect, useState } from "react";
import type { ResumeDocument, ResumeSectionAppearanceOverride, ResumeSectionId } from "../../../content/types";
import { deleteResumeDocument, duplicateResumeDocument, loadResumeDocument, saveResumeDocument } from "../application/resumeDocument.service";
import { getBrowserResumeDocumentsStorage } from "../infrastructure/resumeDocumentsRepository";
import { toRenderableDocument } from "../mappers/resumeRender.mapper";
import type { EditorMode, SaveState, SurfaceMode } from "../resume.constants";
import { createDefaultResumeDocumentDesignSettings } from "../resumeDesign";
import { defaultResumeEditorMode, defaultResumeEditorSurfaceMode } from "../resume.constants";
import { missingResumeNotice } from "./useResumeDocumentViewerViewModel";
import type { ResumeDesignSettings } from "../../../content/types";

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
  const [draft, setDraft] = useState<ResumeDocument | null>(null);
  const [missing, setMissing] = useState(false);
  const [surfaceMode, setSurfaceMode] = useState<SurfaceMode>(defaultResumeEditorSurfaceMode);
  const [editorMode, setEditorMode] = useState<EditorMode>(defaultResumeEditorMode);
  const [saveState, setSaveState] = useState<SaveState>("saved");
  const [lastSavedSnapshot, setLastSavedSnapshot] = useState("");

  useEffect(() => {
    const currentDocument = resumeId ? loadResumeDocument(resumeId, storage) : null;

    if (!currentDocument) {
      setMissing(true);
      return;
    }

    setDraft(currentDocument);
    setLastSavedSnapshot(JSON.stringify(currentDocument));
    setSaveState("saved");
    setMissing(false);
  }, [resumeId, storage]);

  useEffect(() => {
    if (!draft || !lastSavedSnapshot) {
      return;
    }

    const currentSnapshot = JSON.stringify(draft);
    const nextSaveState = deriveResumeSaveState(currentSnapshot, lastSavedSnapshot);

    if (nextSaveState === "saved") {
      setSaveState("saved");
      return;
    }

    setSaveState("unsaved");

    const timeoutId = window.setTimeout(() => {
      setSaveState("saving");
      const savedDocument = saveResumeDocument(draft.id, draft, storage);

      if (!savedDocument) {
        setSaveState("unsaved");
        return;
      }

      const savedSnapshot = JSON.stringify(savedDocument);
      setDraft(savedDocument);
      setLastSavedSnapshot(savedSnapshot);
      setSaveState("saved");
    }, 320);

    return () => window.clearTimeout(timeoutId);
  }, [draft, lastSavedSnapshot, storage]);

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

  function handleDuplicate() {
    if (!draft) {
      return;
    }

    const duplicate = duplicateResumeDocument(draft.id, storage);

    if (!duplicate) {
      return;
    }

    navigate(`/resume/my/${duplicate.id}/edit`);
  }

  function handleDelete() {
    if (!draft) {
      return;
    }

    if (typeof window !== "undefined" && !window.confirm("Delete this resume draft?")) {
      return;
    }

    deleteResumeDocument(draft.id, storage);
    navigate("/resume", { replace: true, state: { resumeNotice: "Resume draft deleted." } });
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
  } as const;
}
