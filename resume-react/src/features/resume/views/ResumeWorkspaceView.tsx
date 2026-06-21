import { Link } from "react-router-dom";
import type { ResumeDocumentSummary } from "../../../content/types";
import type { ResumeTemplateCardModel } from "../mappers/resumeTemplate.mapper";
import ResumeTemplateCard from "../components/workspace/ResumeTemplateCard";
import ResumeWorkspaceCard from "../components/workspace/ResumeWorkspaceCard";
import ResumeWorkspaceNotice from "../components/workspace/ResumeWorkspaceNotice";

export default function ResumeWorkspaceView({
  notice,
  documents,
  templates,
  onDelete,
  onDuplicate,
}: {
  notice: string | null;
  documents: ResumeDocumentSummary[];
  templates: ResumeTemplateCardModel[];
  onDelete: (id: string) => void;
  onDuplicate: (id: string) => void;
}) {
  return (
    <div className="o-container pg-resume-index">
      {notice ? <ResumeWorkspaceNotice notice={notice} /> : null}

      <section className="c-card c-card--hero pg-resume-index__hero">
        <div className="o-stack">
          <span className="pg-resume-index__eyebrow">Resume Workspace</span>
          <h1>Create, edit, and preview resumes</h1>
          <p className="p-resume-hero__meta">
            Start from a blank document or clone one of the built-in templates. Your drafts stay in browser-local storage on this device.
          </p>
          <div className="pg-resume-card-actions">
            <Link to="/resume/new" className="c-button c-button--primary">
              Create Blank Resume
            </Link>
          </div>
        </div>
      </section>

      <section className="c-card pg-resume-workspace">
        <div className="pg-resume-workspace__header">
          <div className="o-stack">
            <span className="pg-resume-index__eyebrow">My Resumes</span>
            <h2>Your saved drafts</h2>
          </div>
          <Link to="/resume/new" className="c-button c-button--secondary">
            New Resume
          </Link>
        </div>

        {documents.length ? (
          <div className="o-grid pg-resume-document-grid" data-columns="2">
            {documents.map((document) => (
              <ResumeWorkspaceCard
                key={document.id}
                document={document}
                onDelete={onDelete}
                onDuplicate={onDuplicate}
              />
            ))}
          </div>
        ) : (
          <div className="pg-resume-workspace__empty">
            <h3>No resumes created yet</h3>
            <p className="p-resume-hero__meta">
              Create a blank resume or start from one of the built-in templates below.
            </p>
            <Link to="/resume/new" className="c-button c-button--primary">
              Create Your First Resume
            </Link>
          </div>
        )}
      </section>

      <section className="o-grid pg-resume-index__grid" data-columns="3" aria-label="Built-in resume templates">
        {templates.map((template) => (
          <ResumeTemplateCard key={template.id} template={template} />
        ))}
      </section>
    </div>
  );
}
