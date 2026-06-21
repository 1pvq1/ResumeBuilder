import { useLocation } from "react-router-dom";
import { classNames } from "../../../../shared/lib/classNames";
import { resumeEditorSectionNav } from "../../resume.constants";
import type { SurfaceMode } from "../../resume.constants";

export default function ResumeEditorSectionNav({ surfaceMode }: { surfaceMode?: SurfaceMode }) {
  const location = useLocation();
  const activeId = location.hash.replace("#", "") || resumeEditorSectionNav[0].id;
  const isSplit = surfaceMode === "split";

  return (
    <aside className={classNames("c-card", "pg-resume-editor__rail", isSplit ? "pg-resume-editor__rail--split" : undefined)}>
      <div className="o-stack">
        <span className="pg-resume-index__eyebrow">Edit Sections</span>
        <nav
          className={classNames(
            "pg-resume-editor__section-nav",
            isSplit ? "pg-resume-editor__section-nav--split" : undefined,
          )}
          aria-label="Resume editor sections"
        >
          {resumeEditorSectionNav.map((section) => (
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
