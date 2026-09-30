import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { classNames } from "../../../../shared/lib/classNames";
import type { ResumeSectionId } from "../../../../content/types";
import type { ResumeEditorEntryLayout } from "../../../../app/preferences/types";
import type { ResumeEditorSplitDisplayMode, SaveState, SurfaceMode } from "../../resume.constants";
import type { ResumeEditorResponsiveLayout } from "../../viewmodels/useResumeEditorWorkspaceCoordinator";
import { clampSplitPaneRatio, useSplitPaneResize } from "../../coordinators/useSplitPaneResize";
import { ResumeEditorSplitToolbar } from "./ResumeEditorSplitToolbar";
import { ResumeEditorTopbar } from "./ResumeEditorTopbar";

export default function ResumeEditorShell({
  resumeId, title, targetRole, surfaceMode, layoutMode, splitDesktopVisible, splitDisplayMode, focusedSectionId,
  focusedSectionLabel, saveState, setSurfaceMode, setSplitDisplayMode, splitPaneRatio, entryLayout,
  setSplitPaneRatio, resetSplitPaneRatio, setEntryLayout, onDuplicate, onDelete, onPrint, formRail, formContent, previewContent,
  lookSummary, previewToolbar, onOpenA4Preview, languageControls,
}: {
  resumeId: string; title: string; targetRole: string; surfaceMode: SurfaceMode; layoutMode: ResumeEditorResponsiveLayout;
  splitDesktopVisible: boolean; splitDisplayMode: ResumeEditorSplitDisplayMode; focusedSectionId: ResumeSectionId;
  focusedSectionLabel: string; saveState: SaveState; setSurfaceMode: (mode: SurfaceMode) => void;
  setSplitDisplayMode: (mode: ResumeEditorSplitDisplayMode) => void; splitPaneRatio: number;
  entryLayout: ResumeEditorEntryLayout; setSplitPaneRatio: (ratio: number) => void; resetSplitPaneRatio: () => void;
  setEntryLayout: (layout: ResumeEditorEntryLayout) => void; onDuplicate: () => void; onDelete: () => void;
  onPrint: () => void;
  formRail: ReactNode; formContent: ReactNode; previewContent: ReactNode;
  lookSummary?: ReactNode;
  previewToolbar?: ReactNode;
  onOpenA4Preview?: () => void;
  languageControls?: ReactNode;
}) {
  const isSplit = surfaceMode === "split";
  const showSplitDesktopControls = isSplit && splitDesktopVisible;
  const isSectionFocus = showSplitDesktopControls && splitDisplayMode === "section-focus";
  const formViewportRef = useRef<HTMLDivElement | null>(null);
  const previewViewportRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!isSectionFocus) return;
    if (formViewportRef.current) formViewportRef.current.scrollTop = 0;
    if (previewViewportRef.current) previewViewportRef.current.scrollTop = 0;
  }, [focusedSectionId, isSectionFocus]);
  const handleSplitDividerPointerDown = useSplitPaneResize({
    enabled: showSplitDesktopControls,
    refs: { formViewportRef, previewViewportRef },
    setSplitPaneRatio,
  });
  const normalizedPaneRatio = clampSplitPaneRatio(splitPaneRatio);

  return (
    <div className="pg-resume-editor" data-surface={surfaceMode} data-layout={layoutMode} data-entry-layout={entryLayout} data-split-desktop={showSplitDesktopControls ? "true" : "false"} data-look-summary={lookSummary && surfaceMode === "form" ? "true" : undefined} data-focused-section={isSectionFocus ? focusedSectionId : undefined} style={isSplit ? ({ "--resume-split-form-width": `${normalizedPaneRatio}fr`, "--resume-split-preview-width": `${100 - normalizedPaneRatio}fr` } as CSSProperties) : undefined}>
      <ResumeEditorTopbar resumeId={resumeId} title={title} targetRole={targetRole} saveState={saveState} surfaceMode={surfaceMode} setSurfaceMode={setSurfaceMode} onDuplicate={onDuplicate} onDelete={onDelete} onPrint={onPrint} onOpenA4Preview={onOpenA4Preview} languageControls={languageControls} />
      {showSplitDesktopControls ? <ResumeEditorSplitToolbar focusedSectionLabel={focusedSectionLabel} isSectionFocus={isSectionFocus} splitDisplayMode={splitDisplayMode} setSplitDisplayMode={setSplitDisplayMode} entryLayout={entryLayout} setEntryLayout={setEntryLayout} resetSplitPaneRatio={resetSplitPaneRatio} /> : null}
      <div className={classNames("o-container", "pg-resume-editor__frame", "pg-resume-editor__content", `pg-resume-editor__content--${surfaceMode}`)}>
        {surfaceMode !== "preview" ? formRail : null}
        {isSplit ? <div className="c-card pg-resume-editor__split-preview-affordance"><div className="pg-resume-editor__split-preview-copy"><span className="pg-resume-index__eyebrow">Preview Available</span><p className="p-resume-hero__meta">Open the full preview on smaller screens.</p></div><button type="button" className="c-button c-button--secondary" onClick={() => setSurfaceMode("preview")}>Open Preview</button></div> : null}
        {surfaceMode !== "preview" ? <div className="pg-resume-editor__form"><div id="resume-editor-form-viewport" ref={formViewportRef} className={classNames("pg-resume-editor__form-viewport", showSplitDesktopControls ? "pg-resume-editor__form-viewport--split" : undefined)}>{formContent}</div></div> : null}
        {showSplitDesktopControls ? <button type="button" className="pg-resume-editor__split-divider" aria-label="Resize split view" onPointerDown={handleSplitDividerPointerDown}><span className="pg-resume-editor__split-divider-handle" /></button> : null}
        {surfaceMode === "form" && lookSummary ? <aside className="pg-resume-editor__look-summary">{lookSummary}</aside> : null}
        {surfaceMode !== "form" ? <aside className={classNames("pg-resume-editor__preview", isSplit ? "pg-resume-editor__preview--split" : undefined)}><div className={classNames("pg-resume-editor__preview-shell", isSplit ? "pg-resume-editor__preview-shell--split" : undefined)}><div className={classNames("pg-resume-editor__preview-header", isSplit ? "pg-resume-editor__preview-header--split" : undefined)}><div className="pg-resume-editor__preview-heading"><span className="pg-resume-index__eyebrow">Live Preview</span>{isSplit ? null : <p className="p-resume-hero__meta">Use preview mode for a full-width review.</p>}</div>{previewToolbar}</div><div ref={previewViewportRef} className={classNames("pg-resume-editor__preview-surface", showSplitDesktopControls ? "pg-resume-editor__preview-surface--split" : undefined)}>{previewContent}</div></div></aside> : null}
      </div>
    </div>
  );
}
