import { Link } from "react-router-dom";
import type { ResumeTemplateCardModel } from "../../mappers/resumeTemplate.mapper";

export default function ResumeTemplateCard({ template }: { template: ResumeTemplateCardModel }) {
  return (
    <article className="c-card pg-resume-template-card">
      <div className="pg-resume-template-card__body">
        <span className="pg-resume-template-card__eyebrow">{template.shortLabel}</span>
        <h2>{template.label}</h2>
        <p className="p-resume-hero__meta">{template.professionalFocus}</p>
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
