import { Link } from "react-router-dom";
import type { ResumeDocumentSummary } from "../../../../content/types";

function formatTimestamp(value: string) {
  try {
    return new Intl.DateTimeFormat(undefined, {
      dateStyle: "medium",
      timeStyle: "short",
    }).format(new Date(value));
  } catch {
    return value;
  }
}

export default function ResumeWorkspaceCard({
  document,
  onDelete,
  onDuplicate,
}: {
  document: ResumeDocumentSummary;
  onDelete: (id: string) => void;
  onDuplicate: (id: string) => void;
}) {
  return (
    <article className="c-card pg-resume-document-card">
      <div className="pg-resume-document-card__body">
        <span className="pg-resume-document-card__eyebrow">My Resume</span>
        <h3>{document.title}</h3>
        <p className="p-resume-hero__meta">{document.targetRole || "No target role yet"}</p>
        <div className="pg-resume-document-card__meta">
          <span>{document.locale === "zh" ? "中文" : "English"} version</span>
          <span>{document.aboutName || "Unnamed profile"}</span>
          <span>Updated {formatTimestamp(document.updatedAt)}</span>
          <span>{document.sourceTemplateId ? `From ${document.sourceTemplateId}` : "Blank draft"}</span>
        </div>
      </div>

      <div className="pg-resume-card-actions">
        <Link to={`/resume/my/${document.id}`} className="c-button c-button--secondary">
          Open
        </Link>
        <Link to={`/resume/my/${document.id}/edit`} className="c-button c-button--primary">
          Edit
        </Link>
        <button type="button" className="c-button c-button--secondary" onClick={() => onDuplicate(document.id)}>
          Duplicate
        </button>
        <button type="button" className="c-button c-button--secondary" onClick={() => onDelete(document.id)}>
          Delete
        </button>
      </div>
    </article>
  );
}
