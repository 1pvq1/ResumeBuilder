import { getVisibleResumePrintSections } from "../../mappers/resumePrint.mapper";
import type { RenderableResume } from "../../mappers/resumeRender.mapper";

export default function ResumePrintContents({ resume }: { resume: RenderableResume }) {
  const sections = getVisibleResumePrintSections(resume);

  return (
    <nav className="c-resume-anchor-nav pg-resume-print__section-nav" aria-label="Resume sections">
      {sections.map((section) => (
        <a key={section.id} href={`#${section.id}`} className="c-resume-anchor-nav__link">
          {section.label}
        </a>
      ))}
    </nav>
  );
}
