import { useLocation } from "react-router-dom";
import { classNames } from "../../../../shared/lib/classNames";
import { resumeEditorLookNav, resumeEditorSectionNav } from "../../resume.constants";
import type { EditorMode, SurfaceMode } from "../../resume.constants";

export default function ResumeEditorSectionNav({
  surfaceMode,
  editorMode,
  setEditorMode,
  onOpenAppSettings,
}: {
  surfaceMode?: SurfaceMode;
  editorMode: EditorMode;
  setEditorMode: (mode: EditorMode) => void;
  onOpenAppSettings: () => void;
}) {
  const location = useLocation();
  const isSplit = surfaceMode === "split";
  const navigationItems = editorMode === "look" ? resumeEditorLookNav : resumeEditorSectionNav;
  const fallbackId = navigationItems[0]?.id ?? "";
  const activeId = navigationItems.some((item) => item.id === location.hash.replace("#", ""))
    ? location.hash.replace("#", "")
    : fallbackId;

  return (
    <aside className={classNames("c-card", "pg-resume-editor__rail", isSplit ? "pg-resume-editor__rail--split" : undefined)}>
      <div className="o-stack">
        <span className="pg-resume-index__eyebrow">Edit</span>
        <div className="pg-resume-editor__rail-controls">
          <div className="pg-resume-editor__mode-switch" role="tablist" aria-label="Resume editor mode">
            {(["data", "look"] as const).map((mode) => (
              <button
                key={mode}
                type="button"
                className={classNames(
                  "c-button",
                  editorMode === mode ? "c-button--primary" : "c-button--secondary",
                  "pg-resume-editor__mode-button",
                )}
                onClick={() => setEditorMode(mode)}
              >
                {mode === "data" ? "Data" : "Look"}
              </button>
            ))}
          </div>
          <div className="o-stack">
            <span className="pg-resume-editor__rail-label">
              {editorMode === "look" ? "Appearance Controls" : "Edit Sections"}
            </span>
            <button type="button" className="c-button c-button--secondary pg-resume-editor__rail-settings-button" onClick={onOpenAppSettings}>
              Settings
            </button>
          </div>
        </div>
        <nav
          className={classNames(
            "pg-resume-editor__section-nav",
            isSplit ? "pg-resume-editor__section-nav--split" : undefined,
          )}
          aria-label={editorMode === "look" ? "Resume appearance controls" : "Resume editor sections"}
        >
          {navigationItems.map((section) => (
            <a
              key={section.id}
              href={`#${section.id}`}
              className={classNames(
                "pg-resume-editor__section-link",
                isSplit ? "pg-resume-editor__section-link--split" : undefined,
                activeId === section.id ? "pg-resume-editor__section-link--active" : undefined,
              )}
              aria-current={activeId === section.id ? "location" : undefined}
            >
              {section.label}
            </a>
          ))}
        </nav>
      </div>
    </aside>
  );
}
