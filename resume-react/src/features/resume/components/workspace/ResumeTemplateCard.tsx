import { Link } from "react-router-dom";
import TagList from "../../../../shared/ui/TagList";
import type { ResumeTemplateViewMode } from "../../../../content/types";
import { classNames } from "../../../../shared/lib/classNames";
import type { ResumeTemplateCardModel } from "../../mappers/resumeTemplate.mapper";
import ResumeIcon from "../viewer/ResumeIcon";
import { getResumeTemplateCardVisual } from "./resumeTemplateCardVisual";

export default function ResumeTemplateCard({
  template,
  mode = "grid",
}: {
  template: ResumeTemplateCardModel;
  mode?: ResumeTemplateViewMode;
}) {
  const visual = getResumeTemplateCardVisual(template);

  return (
    <article
      className={classNames("c-card", "pg-resume-template-card", mode === "list" ? "pg-resume-template-card--list" : undefined)}
      data-template-theme={visual.theme}
    >
      <div className="pg-resume-template-card__body">
        <div className="pg-resume-template-card__header">
          <span className="pg-resume-template-card__icon-tile">
            <ResumeIcon iconId={visual.iconId} provider="lucide" />
          </span>
          <div className="pg-resume-template-card__meta">
            <span className="pg-resume-template-card__eyebrow">{template.shortLabel}</span>
            <span className="pg-resume-template-card__category">{template.categoryLabel}</span>
          </div>
          <span className="pg-resume-template-card__theme-preview">{template.recommendedTheme}</span>
        </div>
        <div className="pg-resume-template-card__title-row">
          <ResumeIcon iconId={visual.iconId} provider="lucide" className="pg-resume-template-card__title-icon" />
          <h2>{template.label}</h2>
        </div>
        <p className="pg-resume-template-card__focus">{template.professionalFocus}</p>
        <div className="pg-resume-template-card__details">
          <span className="pg-resume-template-card__details-label">Core toolkit</span>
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
