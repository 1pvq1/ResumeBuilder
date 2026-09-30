import { Link } from "react-router-dom";
import type {
  ResumeDocumentSummary,
  ResumeTemplateViewMode,
} from "../../../content/types";
import ResumeTemplateCard from "../components/workspace/ResumeTemplateCard";
import ResumeTemplateFilterBar from "../components/workspace/ResumeTemplateFilterBar";
import ResumeTemplateViewSwitcher from "../components/workspace/ResumeTemplateViewSwitcher";
import ResumeWorkspaceCard from "../components/workspace/ResumeWorkspaceCard";
import ResumeWorkspaceNotice from "../components/workspace/ResumeWorkspaceNotice";
import type { ResumeTemplateCatalogState } from "../viewmodels/ResumeTemplateCatalogViewModel";

export default function ResumeWorkspaceView({
  notice,
  documents,
  catalog,
  onDelete,
  onDuplicate,
  onTemplateFilterChange,
  onClearTemplateFilters,
  onTemplateViewModeChange,
}: {
  notice: string | null;
  documents: ResumeDocumentSummary[];
  catalog: ResumeTemplateCatalogState;
  onDelete: (id: string) => void;
  onDuplicate: (id: string) => void;
  onTemplateFilterChange: (patch: Record<string, string | undefined>) => void;
  onClearTemplateFilters: () => void;
  onTemplateViewModeChange: (mode: ResumeTemplateViewMode) => void;
}) {
  return (
    <div className="o-container pg-resume-index">
      {notice ? <ResumeWorkspaceNotice notice={notice} /> : null}

      <section className="c-card c-card--hero pg-resume-index__hero">
        <div className="o-stack">
          <span className="pg-resume-index__eyebrow">Resume Workspace</span>
          <h1>Create, edit, and preview resumes</h1>
          <p className="p-resume-hero__meta">
            Start from a blank document or clone one of the built-in templates. Your drafts are saved in the shared project store and appear in every browser using this local server.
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

      <section className="pg-resume-template-catalog" aria-label="Built-in resume templates">
        <div className="pg-resume-template-catalog__header">
          <div className="o-stack">
            <span className="pg-resume-index__eyebrow">Built-In Templates</span>
            <h2>Browse the full resume catalog</h2>
            <p className="p-resume-hero__meta">
              Search by role, browse by category, and clone a starter tailored to the work you want to target.
            </p>
          </div>
        </div>

        <ResumeTemplateFilterBar
          filter={catalog.filter}
          categories={catalog.categories}
          tags={catalog.tags}
          onChange={onTemplateFilterChange}
          onClear={onClearTemplateFilters}
        />

        <div className="pg-resume-template-catalog__toolbar">
          <span className="p-resume-hero__meta">
            {catalog.templates.length} {catalog.templates.length === 1 ? "template" : "templates"}
          </span>
          <ResumeTemplateViewSwitcher value={catalog.viewMode} onChange={onTemplateViewModeChange} />
        </div>

        {catalog.templates.length ? (
          <div
            className={catalog.viewMode === "grid" ? "o-grid pg-resume-index__grid" : "pg-resume-template-list"}
            data-columns={catalog.viewMode === "grid" ? "3" : undefined}
          >
            {catalog.templates.map((template) => (
              <ResumeTemplateCard key={template.id} template={template} mode={catalog.viewMode} />
            ))}
          </div>
        ) : (
          <section className="c-card pg-resume-template-empty">
            <h3>No templates match the current filters</h3>
            <p className="p-resume-hero__meta">
              Clear the search and filters to return to the full built-in catalog.
            </p>
            <button type="button" className="c-button c-button--secondary" onClick={onClearTemplateFilters}>
              Clear filters
            </button>
          </section>
        )}
      </section>
    </div>
  );
}
