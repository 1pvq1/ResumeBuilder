import { classNames } from "../../../../../shared/lib/classNames";
import { resolveResumeSectionAppearance, resolveResumeSectionContentLayout } from "../../../resumeDesign";
import ResumeCollectionLayout from "../ResumeCollectionLayout";
import {
  getEducationScore,
  getPreviewTargetAttributes,
  getResumeSectionClassName,
} from "../resumeSectionView.helpers";
import { ResumeSectionHeading } from "../ResumeSectionHeading";
import type { ResumeSectionViewProps } from "../resumeSectionView.types";

export function ResumeEducationView({ resume, printMode, highlightedPreviewTargetId }: ResumeSectionViewProps) {
  const appearance = resolveResumeSectionAppearance(resume.design, "education");
  const layout = resolveResumeSectionContentLayout(resume.design, "education");

  return (
    <section id="education" className={getResumeSectionClassName(printMode)}>
      <ResumeSectionHeading as="h2" glyph="education" provider={appearance.iconProvider} className="p-resume-section__title">
        Education
      </ResumeSectionHeading>
      <ResumeCollectionLayout
        layout={layout === "timeline" ? "vertical" : layout}
        items={resume.education}
        getScore={getEducationScore}
        renderItem={(education, educationIndex, itemClassName) => (
          <article key={`${education.school}-${education.time}-${educationIndex}`} className={classNames("o-stack", itemClassName)}>
            <div className="o-cluster" {...getPreviewTargetAttributes(`education.${educationIndex}.heading`, highlightedPreviewTargetId)}>
              <h3>{education.school}</h3>
              <span className="p-resume-hero__meta">{education.time}</span>
            </div>
            <p className="p-resume-hero__meta" {...getPreviewTargetAttributes(`education.${educationIndex}.degree`, highlightedPreviewTargetId)}>
              {education.major} · {education.degree}
            </p>
            <ul className="p-resume-list" {...getPreviewTargetAttributes(`education.${educationIndex}.details`, highlightedPreviewTargetId)}>
              {education.details.map((detail) => <li key={detail}>{detail}</li>)}
            </ul>
          </article>
        )}
      />
    </section>
  );
}
