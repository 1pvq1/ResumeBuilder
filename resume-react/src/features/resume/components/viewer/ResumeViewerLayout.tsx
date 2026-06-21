import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import ResumeSectionNav from "./ResumeSectionNav";

export default function ResumeViewerLayout({
  backHref,
  backLabel,
  actions,
  children,
}: {
  backHref: string;
  backLabel: string;
  actions?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="pg-resume-viewer">
      <header className="pg-resume-viewer__topbar">
        <div className="o-container pg-resume-viewer__topbar-inner">
          <Link to={backHref} className="c-button c-button--secondary pg-resume-viewer__back">
            {backLabel}
          </Link>

          <ResumeSectionNav />

          {actions ? <div className="pg-resume-viewer__actions">{actions}</div> : null}
        </div>
      </header>
      {children}
    </div>
  );
}
