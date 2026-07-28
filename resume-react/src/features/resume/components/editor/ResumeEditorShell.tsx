/* eslint-disable react-refresh/only-export-components */
import type { CSSProperties, ReactNode } from "react";
import { classNames } from "../../../../shared/lib/classNames";
import type { ResumeSectionId } from "../../../../content/types";
import type { ResumeEditorSplitDisplayMode, SaveState, SurfaceMode } from "../../resume.constants";
import type { ResumeEditorResponsiveLayout } from "../../viewmodels/useResumeEditorWorkspaceCoordinator";
import { clampSplitPaneRatio, useSplitPaneResize } from "../../coordinators/useSplitPaneResize";
import { calculateBoundaryAwareScrollTarget, useSplitScrollSync } from "../../coordinators/useSplitScrollSync";
import { ResumeEditorSplitToolbar } from "./ResumeEditorSplitToolbar";
import { ResumeEditorTopbar } from "./ResumeEditorTopbar";

export { calculateBoundaryAwareScrollTarget };

export default function ResumeEditorShell({
  resumeId, title, targetRole, surfaceMode, layoutMode, splitDesktopVisible, splitDisplayMode, focusedSectionId,
  focusedSectionLabel, saveState, setSurfaceMode, setSplitDisplayMode, splitPaneRatio, splitScrollMode,
  setSplitPaneRatio, resetSplitPaneRatio, setSplitScrollMode, onDuplicate, onDelete, formRail, formContent, previewContent,
}: {
  resumeId: string; title: string; targetRole: string; surfaceMode: SurfaceMode; layoutMode: ResumeEditorResponsiveLayout;
  splitDesktopVisible: boolean; splitDisplayMode: ResumeEditorSplitDisplayMode; focusedSectionId: ResumeSectionId;
  focusedSectionLabel: string; saveState: SaveState; setSurfaceMode: (mode: SurfaceMode) => void;
  setSplitDisplayMode: (mode: ResumeEditorSplitDisplayMode) => void; splitPaneRatio: number;
  splitScrollMode: "synced" | "independent"; setSplitPaneRatio: (ratio: number) => void; resetSplitPaneRatio: () => void;
  setSplitScrollMode: (mode: "synced" | "independent") => void; onDuplicate: () => void; onDelete: () => void;
  formRail: ReactNode; formContent: ReactNode; previewContent: ReactNode;
}) {
  const isSplit = surfaceMode === "split";
  const showSplitDesktopControls = isSplit && splitDesktopVisible;
  const isSectionFocus = showSplitDesktopControls && splitDisplayMode === "section-focus";
  const { formViewportRef, previewViewportRef, syncSourceLabel } = useSplitScrollSync({
    enabled: showSplitDesktopControls && splitScrollMode === "synced" && !isSectionFocus,
    resetKey: isSectionFocus ? focusedSectionId : undefined,
  });
  const handleSplitDividerPointerDown = useSplitPaneResize({
    enabled: showSplitDesktopControls,
    refs: { formViewportRef, previewViewportRef },
    setSplitPaneRatio,
  });
  const normalizedPaneRatio = clampSplitPaneRatio(splitPaneRatio);

  return (
    <div className="pg-resume-editor" data-surface={surfaceMode} data-layout={layoutMode} data-split-desktop={showSplitDesktopControls ? "true" : "false"} data-focused-section={isSectionFocus ? focusedSectionId : undefined} data-split-scroll-mode={isSplit ? splitScrollMode : undefined} style={isSplit ? ({ "--resume-split-form-width": `${normalizedPaneRatio}fr`, "--resume-split-preview-width": `${100 - normalizedPaneRatio}fr` } as CSSProperties) : undefined}>
      <ResumeEditorTopbar resumeId={resumeId} title={title} targetRole={targetRole} saveState={saveState} surfaceMode={surfaceMode} setSurfaceMode={setSurfaceMode} onDuplicate={onDuplicate} onDelete={onDelete} />
      {showSplitDesktopControls ? <ResumeEditorSplitToolbar focusedSectionLabel={focusedSectionLabel} isSectionFocus={isSectionFocus} splitDisplayMode={splitDisplayMode} splitScrollMode={splitScrollMode} setSplitDisplayMode={setSplitDisplayMode} setSplitScrollMode={setSplitScrollMode} resetSplitPaneRatio={resetSplitPaneRatio} syncSourceLabel={syncSourceLabel} /> : null}
      <div className={classNames("o-container", "pg-resume-editor__frame", "pg-resume-editor__content", `pg-resume-editor__content--${surfaceMode}`)}>
        {surfaceMode !== "preview" ? formRail : null}
        {isSplit ? <div className="c-card pg-resume-editor__split-preview-affordance"><div className="pg-resume-editor__split-preview-copy"><span className="pg-resume-index__eyebrow">Preview Available</span><p className="p-resume-hero__meta">Open the full preview on smaller screens.</p></div><button type="button" className="c-button c-button--secondary" onClick={() => setSurfaceMode("preview")}>Open Preview</button></div> : null}
        {surfaceMode !== "preview" ? <div className="pg-resume-editor__form"><div ref={formViewportRef} className={classNames("pg-resume-editor__form-viewport", showSplitDesktopControls ? "pg-resume-editor__form-viewport--split" : undefined)}>{formContent}</div></div> : null}
        {showSplitDesktopControls ? <button type="button" className="pg-resume-editor__split-divider" aria-label="Resize split view" onPointerDown={handleSplitDividerPointerDown}><span className="pg-resume-editor__split-divider-handle" /></button> : null}
        {surfaceMode !== "form" ? <aside className={classNames("pg-resume-editor__preview", isSplit ? "pg-resume-editor__preview--split" : undefined)}><div className={classNames("pg-resume-editor__preview-shell", isSplit ? "pg-resume-editor__preview-shell--split" : undefined)}><div className={classNames("pg-resume-editor__preview-header", isSplit ? "pg-resume-editor__preview-header--split" : undefined)}><div className="pg-resume-editor__preview-heading"><span className="pg-resume-index__eyebrow">Live Preview</span>{isSplit ? null : <p className="p-resume-hero__meta">Use preview mode for a full-width review.</p>}</div></div><div ref={previewViewportRef} className={classNames("pg-resume-editor__preview-surface", showSplitDesktopControls ? "pg-resume-editor__preview-surface--split" : undefined)}>{previewContent}</div></div></aside> : null}
      </div>
    </div>
  );
}
