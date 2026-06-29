import { Link } from "react-router-dom";
import TagList from "../../../../shared/ui/TagList";
import type { ResumeTemplateViewMode } from "../../../../content/types";
import { classNames } from "../../../../shared/lib/classNames";
import type { ResumeTemplateCardModel } from "../../mappers/resumeTemplate.mapper";

export default function ResumeTemplateCard({
  template,
  mode = "grid",
}: {
  template: ResumeTemplateCardModel;
  mode?: ResumeTemplateViewMode;
}) {
  return (
    <article className={classNames("c-card", "pg-resume-template-card", mode === "list" ? "pg-resume-template-card--list" : undefined)}>
      <div className="pg-resume-template-card__body">
        <div className="pg-resume-template-card__meta">
          <span className="pg-resume-template-card__eyebrow">{template.shortLabel}</span>
          <span className="pg-resume-template-card__category">{template.categoryLabel}</span>
        </div>
        <h2>{template.label}</h2>
        <p className="p-resume-hero__meta">{template.professionalFocus}</p>
        <div className="pg-resume-template-card__details">
          <span className="pg-resume-template-card__theme">Theme: {template.recommendedTheme}</span>
          <TagList items={template.tags} />
        </div>
      </div>

      <div className="pg-resume-card-actions">
        <Link to={`/resume/${template.id}`} className="c-button c-button--secondary">
          View Template
        </Link>
        <Link to={`/resume/new?template=${template.id}`} className="c-button c-button--primary">
          Use This Template
        </Link>
      </div>
    </article>
  );
}
