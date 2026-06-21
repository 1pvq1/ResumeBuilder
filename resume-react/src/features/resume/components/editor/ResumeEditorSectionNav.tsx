import { useLocation } from "react-router-dom";
import { classNames } from "../../../../shared/lib/classNames";
import { resumeEditorSectionNav } from "../../resume.constants";

export default function ResumeEditorSectionNav() {
  const location = useLocation();
  const activeId = location.hash.replace("#", "") || resumeEditorSectionNav[0].id;

  return (
    <aside className="c-card pg-resume-editor__rail">
      <div className="o-stack">
        <span className="pg-resume-index__eyebrow">Edit Sections</span>
        <nav className="pg-resume-editor__section-nav" aria-label="Resume editor sections">
          {resumeEditorSectionNav.map((section) => (
            <a
              key={section.id}
              href={`#${section.id}`}
              className={classNames(
                "pg-resume-editor__section-link",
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
