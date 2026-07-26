import type { ReactNode } from "react";

export default function ResumeEditorEntryShell({
  eyebrow,
  title,
  summary,
  toolbar,
  children,
}: {
  eyebrow?: string;
  title: string;
  summary?: string;
  toolbar?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section className="c-card c-card--soft pg-resume-editor__entry-shell">
      <div className="pg-resume-editor__entry-header">
        <div className="pg-resume-editor__entry-heading">
          {eyebrow ? <span className="pg-resume-index__eyebrow pg-resume-editor__entry-eyebrow">{eyebrow}</span> : null}
          <h4 className="pg-resume-editor__entry-title">{title}</h4>
          {summary ? <p className="p-resume-hero__meta pg-resume-editor__entry-summary">{summary}</p> : null}
        </div>
        {toolbar}
      </div>
      {children}
    </section>
  );
}
