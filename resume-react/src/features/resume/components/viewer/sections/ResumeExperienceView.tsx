import type { TimelineAppearance } from "../../../../../shared/ui/timeline.types";
import Timeline from "../../../../../shared/ui/patterns/Timeline";
import { classNames } from "../../../../../shared/lib/classNames";
import { resolveResumeSectionAppearance, resolveResumeSectionContentLayout } from "../../../resumeDesign";
import ResumeCollectionLayout from "../ResumeCollectionLayout";
import {
  getExperienceScore,
  getPreviewTargetAttributes,
  getResumeSectionClassName,
} from "../resumeSectionView.helpers";
import { ResumeSectionHeading } from "../ResumeSectionHeading";
import type { ResumeSectionViewProps } from "../resumeSectionView.types";

interface ResumeExperienceViewProps extends ResumeSectionViewProps {
  timelineAppearance: TimelineAppearance;
}

export function ResumeExperienceView({
  resume,
  printMode,
  highlightedPreviewTargetId,
  timelineAppearance,
}: ResumeExperienceViewProps) {
  const appearance = resolveResumeSectionAppearance(resume.design, "experience");
  const layout = resolveResumeSectionContentLayout(resume.design, "experience");

  return (
    <section id="experience" className={getResumeSectionClassName(printMode)}>
      <ResumeSectionHeading as="h2" glyph="experience" provider={appearance.iconProvider} className="p-resume-section__title">
        Experience
      </ResumeSectionHeading>
      {layout === "timeline" && !printMode ? (
        <Timeline
          items={resume.experience.map((experience) => ({
            id: `${experience.company}-${experience.time}`,
            title: experience.company,
            subtitle: experience.role,
            meta: experience.time,
            body: experience.summary,
            details: experience.details,
          }))}
          detailsMode={timelineAppearance.detailsMode}
          appearance={timelineAppearance}
          getHeaderProps={(_, index) => getPreviewTargetAttributes(`experience.${index}.heading`, highlightedPreviewTargetId)}
          getSubtitleProps={(_, index) => getPreviewTargetAttributes(`experience.${index}.role`, highlightedPreviewTargetId)}
          getBodyProps={(_, index) => getPreviewTargetAttributes(`experience.${index}.summary`, highlightedPreviewTargetId)}
          getDetailsProps={(_, index) => getPreviewTargetAttributes(`experience.${index}.details`, highlightedPreviewTargetId)}
        />
      ) : (
        <ResumeCollectionLayout
          layout={layout === "timeline" ? "vertical" : layout}
          items={resume.experience}
          getScore={getExperienceScore}
          renderItem={(experience, experienceIndex, itemClassName) => (
            <article key={`${experience.company}-${experience.time}-${experienceIndex}`} className={classNames("o-stack", itemClassName)}>
              <div className="o-cluster" {...getPreviewTargetAttributes(`experience.${experienceIndex}.heading`, highlightedPreviewTargetId)}>
                <h3>{experience.company}</h3>
                <span className="p-resume-hero__meta">{experience.time}</span>
              </div>
              <p className="p-resume-hero__meta" {...getPreviewTargetAttributes(`experience.${experienceIndex}.role`, highlightedPreviewTargetId)}>{experience.role}</p>
              <p className="p-resume-hero__meta" {...getPreviewTargetAttributes(`experience.${experienceIndex}.summary`, highlightedPreviewTargetId)}>{experience.summary}</p>
              <ul className="p-resume-list" {...getPreviewTargetAttributes(`experience.${experienceIndex}.details`, highlightedPreviewTargetId)}>
                {experience.details.map((detail) => <li key={detail}>{detail}</li>)}
              </ul>
            </article>
          )}
        />
      )}
    </section>
  );
}
