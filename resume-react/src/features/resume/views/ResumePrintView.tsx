import { Link } from "react-router-dom";
import ResumeSections from "../components/viewer/ResumeSections";
import type { RenderableResume } from "../mappers/resumeRender.mapper";

export default function ResumePrintView({
  backHref,
  resume,
}: {
  backHref: string;
  resume: RenderableResume;
}) {
  return (
    <div className="o-container">
      <div className="pg-resume__print-controls u-hide-print">
        <Link to={backHref} className="c-button c-button--secondary">
          Back to interactive view
        </Link>
      </div>

      <article className="pg-resume-print print-page">
        <header className="c-card p-resume-section print-card">
          <h1>{resume.printTitle}</h1>
          <p className="p-resume-hero__meta">{resume.about.name}</p>
          <p className="p-resume-hero__meta">{resume.about.title}</p>
          <p className="p-resume-hero__meta">
            {resume.about.email} · {resume.about.phone} · {resume.about.github}
          </p>
        </header>

        <ResumeSections resume={resume} printMode />
      </article>
    </div>
  );
}
