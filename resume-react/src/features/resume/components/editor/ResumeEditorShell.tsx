import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { classNames } from "../../../../shared/lib/classNames";
import type { SaveState, SurfaceMode } from "../../resume.constants";
import { resumeSurfaceModes } from "../../resume.constants";

export default function ResumeEditorShell({
  resumeId,
  title,
  targetRole,
  surfaceMode,
  saveState,
  setSurfaceMode,
  onDuplicate,
  onDelete,
  formRail,
  formContent,
  previewContent,
}: {
  resumeId: string;
  title: string;
  targetRole: string;
  surfaceMode: SurfaceMode;
  saveState: SaveState;
  setSurfaceMode: (mode: SurfaceMode) => void;
  onDuplicate: () => void;
  onDelete: () => void;
  formRail: ReactNode;
  formContent: ReactNode;
  previewContent: ReactNode;
}) {
  return (
    <div className="pg-resume-editor">
      <header className="pg-resume-editor__topbar">
        <div className="o-container pg-resume-editor__frame pg-resume-editor__topbar-inner">
          <div className="pg-resume-editor__topbar-group pg-resume-editor__topbar-group--nav">
            <Link to="/resume" className="c-button c-button--secondary">
              Workspace
            </Link>
            <Link to={`/resume/my/${resumeId}`} className="c-button c-button--secondary">
              Back to Preview
            </Link>
          </div>

          <div className="pg-resume-editor__context">
            <span className="pg-resume-index__eyebrow">Editing Resume</span>
            <div className="pg-resume-editor__context-row">
              <h1 className="pg-resume-editor__title">{title || "Untitled resume"}</h1>
              {targetRole ? <span className="pg-resume-editor__target-role">{targetRole}</span> : null}
            </div>
            <span className="pg-resume-editor__status" data-state={saveState} aria-live="polite">
              {saveState === "saved" ? "Saved" : saveState === "saving" ? "Saving..." : "Unsaved changes"}
            </span>
          </div>

          <div className="pg-resume-editor__topbar-group pg-resume-editor__topbar-group--actions">
            <div className="pg-resume-editor__surface-toggle" role="tablist" aria-label="Editor surfaces">
              {resumeSurfaceModes.map((mode) => (
                <button
                  key={mode}
                  type="button"
                  className={classNames(
                    "c-button",
                    surfaceMode === mode ? "c-button--primary" : "c-button--secondary",
                    "pg-resume-editor__surface-button",
                  )}
                  onClick={() => setSurfaceMode(mode)}
                >
                  {mode === "form" ? "Form" : mode === "split" ? "Split" : "Preview"}
                </button>
              ))}
            </div>
            <div className="pg-resume-editor__utility-actions">
              <Link to={`/resume/my/${resumeId}/print`} className="c-button c-button--secondary">
                Print
              </Link>
              <button type="button" className="c-button c-button--secondary" onClick={onDuplicate}>
                Duplicate
              </button>
              <button type="button" className="c-button c-button--ghost pg-resume-editor__delete-button" onClick={onDelete}>
                Delete
              </button>
            </div>
          </div>
        </div>
      </header>

      <div
        className={classNames(
          "o-container",
          "pg-resume-editor__frame",
          "pg-resume-editor__content",
          `pg-resume-editor__content--${surfaceMode}`,
        )}
      >
        {surfaceMode !== "preview" ? formRail : null}
        {surfaceMode !== "preview" ? <div className="pg-resume-editor__form">{formContent}</div> : null}
        {surfaceMode !== "form" ? (
          <aside className="pg-resume-editor__preview">
            <div className="pg-resume-editor__preview-shell">
              <div className="pg-resume-editor__preview-header">
                <span className="pg-resume-index__eyebrow">Live Preview</span>
                <p className="p-resume-hero__meta">Use preview mode for a full-width review.</p>
              </div>
              <div className="pg-resume-editor__preview-surface">{previewContent}</div>
            </div>
          </aside>
        ) : null}
      </div>
    </div>
  );
}
