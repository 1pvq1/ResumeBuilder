import { Link } from "react-router-dom";
import ResumeSections from "../components/viewer/ResumeSections";
import type { RenderableResume } from "../mappers/resumeRender.mapper";
import { getResumeDesignScopeProps } from "../resumeDesign";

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
        <div {...getResumeDesignScopeProps(resume.design)}>
          <ResumeSections resume={resume} printMode />
        </div>
      </article>
    </div>
  );
}
