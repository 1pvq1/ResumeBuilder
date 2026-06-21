import type { ReactNode } from "react";

export default function ResumeSectionCard({
  id,
  title,
  visible,
  onToggle,
  children,
}: {
  id: string;
  title: string;
  visible?: boolean;
  onToggle?: () => void;
  children: ReactNode;
}) {
  return (
    <section id={id} className="c-card pg-resume-editor__panel">
      <div className="pg-resume-editor__section-header">
        <h3>{title}</h3>
        {typeof visible === "boolean" && onToggle ? (
          <button type="button" className="c-button c-button--secondary" onClick={onToggle}>
            {visible ? "Hide section" : "Show section"}
          </button>
        ) : null}
      </div>
      {children}
    </section>
  );
}
