import { Link } from "react-router-dom";
import ResumeSections from "../components/viewer/ResumeSections";
import ResumeThemeScope from "../components/viewer/ResumeThemeScope";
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
        <ResumeThemeScope design={resume.design}>
          <ResumeSections resume={resume} printMode />
        </ResumeThemeScope>
      </article>
    </div>
  );
}
