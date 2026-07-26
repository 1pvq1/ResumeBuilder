import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { classNames } from "../../../../shared/lib/classNames";
import type { SaveState, SurfaceMode } from "../../resume.constants";
import { resumeSurfaceModes } from "../../resume.constants";
import type { ResumeEditorResponsiveLayout } from "../../viewmodels/useResumeEditorWorkspaceCoordinator";

function clampSplitPaneRatio(value: number) {
  return Math.min(68, Math.max(42, Math.round(value)));
}

export default function ResumeEditorShell({
  resumeId,
  title,
  targetRole,
  surfaceMode,
  layoutMode,
  saveState,
  setSurfaceMode,
  splitPaneRatio,
  splitScrollMode,
  setSplitPaneRatio,
  resetSplitPaneRatio,
  setSplitScrollMode,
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
  layoutMode: ResumeEditorResponsiveLayout;
  saveState: SaveState;
  setSurfaceMode: (mode: SurfaceMode) => void;
  splitPaneRatio: number;
  splitScrollMode: "synced" | "independent";
  setSplitPaneRatio: (ratio: number) => void;
  resetSplitPaneRatio: () => void;
  setSplitScrollMode: (mode: "synced" | "independent") => void;
  onDuplicate: () => void;
  onDelete: () => void;
  formRail: ReactNode;
  formContent: ReactNode;
  previewContent: ReactNode;
}) {
  const isSplit = surfaceMode === "split";
  const formViewportRef = useRef<HTMLDivElement | null>(null);
  const previewViewportRef = useRef<HTMLDivElement | null>(null);
  const [isSplitViewportVisible, setIsSplitViewportVisible] = useState(() =>
    typeof window !== "undefined" ? window.matchMedia("(min-width: 1024px)").matches : false,
  );

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    const mediaQuery = window.matchMedia("(min-width: 1024px)");
    const update = () => setIsSplitViewportVisible(mediaQuery.matches);

    update();
    mediaQuery.addEventListener("change", update);
    return () => mediaQuery.removeEventListener("change", update);
  }, []);

  const showSplitDesktopControls = isSplit && isSplitViewportVisible;
  const normalizedPaneRatio = clampSplitPaneRatio(splitPaneRatio);

  useEffect(() => {
    if (!showSplitDesktopControls || splitScrollMode !== "synced") {
      return;
    }

    const formViewport = formViewportRef.current;
    const previewViewport = previewViewportRef.current;

    if (!formViewport || !previewViewport) {
      return;
    }

    let activeSource: "form" | "preview" | null = null;
    let releaseFrame = 0;

    const syncScroll = (source: HTMLDivElement, target: HTMLDivElement, sourceId: "form" | "preview") => {
      if (activeSource && activeSource !== sourceId) {
        return;
      }

      activeSource = sourceId;
      const sourceMax = Math.max(source.scrollHeight - source.clientHeight, 1);
      const targetMax = Math.max(target.scrollHeight - target.clientHeight, 0);
      const progress = source.scrollTop / sourceMax;
      target.scrollTop = targetMax * progress;

      cancelAnimationFrame(releaseFrame);
      releaseFrame = window.requestAnimationFrame(() => {
        activeSource = null;
      });
    };

    const handleFormScroll = () => syncScroll(formViewport, previewViewport, "form");
    const handlePreviewScroll = () => syncScroll(previewViewport, formViewport, "preview");

    handleFormScroll();
    formViewport.addEventListener("scroll", handleFormScroll, { passive: true });
    previewViewport.addEventListener("scroll", handlePreviewScroll, { passive: true });

    return () => {
      cancelAnimationFrame(releaseFrame);
      formViewport.removeEventListener("scroll", handleFormScroll);
      previewViewport.removeEventListener("scroll", handlePreviewScroll);
    };
  }, [showSplitDesktopControls, splitScrollMode]);

  function handleSplitDividerPointerDown(event: React.PointerEvent<HTMLButtonElement>) {
    const formViewport = formViewportRef.current;
    const previewViewport = previewViewportRef.current;

    if (!showSplitDesktopControls || !formViewport || !previewViewport) {
      return;
    }

    event.preventDefault();

    const bounds = {
      left: formViewport.getBoundingClientRect().left,
      right: previewViewport.getBoundingClientRect().right,
    };

    const previousUserSelect = document.body.style.userSelect;
    document.body.style.userSelect = "none";

    const handlePointerMove = (moveEvent: PointerEvent) => {
      const relativeX = moveEvent.clientX - bounds.left;
      const width = Math.max(bounds.right - bounds.left, 1);
      setSplitPaneRatio(clampSplitPaneRatio((relativeX / width) * 100));
    };

    const handlePointerUp = () => {
      document.body.style.userSelect = previousUserSelect;
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", handlePointerUp);
    };

    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerup", handlePointerUp);
  }

  return (
    <div
      className="pg-resume-editor"
      data-surface={surfaceMode}
      data-layout={layoutMode}
      data-split-scroll-mode={isSplit ? splitScrollMode : undefined}
      style={
        isSplit
          ? ({
              "--resume-split-form-width": `${normalizedPaneRatio}fr`,
              "--resume-split-preview-width": `${100 - normalizedPaneRatio}fr`,
            } as CSSProperties)
          : undefined
      }
    >
      <header className="pg-resume-editor__topbar">
        <div
          className={classNames(
            "o-container",
            "pg-resume-editor__frame",
            "pg-resume-editor__topbar-inner",
            isSplit ? "pg-resume-editor__topbar-inner--split" : undefined,
          )}
        >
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
        {isSplit ? (
          <div className="c-card pg-resume-editor__split-preview-affordance">
            <div className="pg-resume-editor__split-preview-copy">
              <span className="pg-resume-index__eyebrow">Preview Available</span>
              <p className="p-resume-hero__meta">Open the full preview on smaller screens.</p>
            </div>
            <button type="button" className="c-button c-button--secondary" onClick={() => setSurfaceMode("preview")}>
              Open Preview
            </button>
          </div>
        ) : null}
        {surfaceMode !== "preview" ? (
          <div className="pg-resume-editor__form">
            <div
              ref={formViewportRef}
              className={classNames(
                "pg-resume-editor__form-viewport",
                showSplitDesktopControls ? "pg-resume-editor__form-viewport--split" : undefined,
              )}
            >
              {formContent}
            </div>
          </div>
        ) : null}
        {showSplitDesktopControls ? (
          <button
            type="button"
            className="pg-resume-editor__split-divider"
            aria-label="Resize split view"
            onPointerDown={handleSplitDividerPointerDown}
          >
            <span className="pg-resume-editor__split-divider-handle" />
          </button>
        ) : null}
        {surfaceMode !== "form" ? (
          <aside className={classNames("pg-resume-editor__preview", isSplit ? "pg-resume-editor__preview--split" : undefined)}>
            <div
              className={classNames(
                "pg-resume-editor__preview-shell",
                isSplit ? "pg-resume-editor__preview-shell--split" : undefined,
              )}
            >
              <div
                className={classNames(
                  "pg-resume-editor__preview-header",
                  isSplit ? "pg-resume-editor__preview-header--split" : undefined,
                )}
              >
                <div className="pg-resume-editor__preview-heading">
                  <span className="pg-resume-index__eyebrow">Live Preview</span>
                  {isSplit ? null : <p className="p-resume-hero__meta">Use preview mode for a full-width review.</p>}
                </div>
                {showSplitDesktopControls ? (
                  <div className="pg-resume-editor__preview-controls">
                    <div className="pg-resume-editor__split-scroll-toggle" role="tablist" aria-label="Split scrolling mode">
                      {(["independent", "synced"] as const).map((mode) => (
                        <button
                          key={mode}
                          type="button"
                          className={classNames(
                            "c-button",
                            splitScrollMode === mode ? "c-button--primary" : "c-button--secondary",
                            "pg-resume-editor__split-scroll-button",
                          )}
                          onClick={() => setSplitScrollMode(mode)}
                        >
                          {mode === "synced" ? "Synced" : "Independent"}
                        </button>
                      ))}
                    </div>
                    <button type="button" className="c-button c-button--secondary" onClick={resetSplitPaneRatio}>
                      Reset Split
                    </button>
                  </div>
                ) : null}
              </div>
              <div
                ref={previewViewportRef}
                className={classNames(
                  "pg-resume-editor__preview-surface",
                  showSplitDesktopControls ? "pg-resume-editor__preview-surface--split" : undefined,
                )}
              >
                {previewContent}
              </div>
            </div>
          </aside>
        ) : null}
      </div>
    </div>
  );
}
