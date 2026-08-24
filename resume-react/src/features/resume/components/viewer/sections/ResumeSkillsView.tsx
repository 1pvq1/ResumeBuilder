import { classNames } from "../../../../../shared/lib/classNames";
import { resolveResumeSectionAppearance, resolveResumeSectionContentLayout } from "../../../resumeDesign";
import ResumeCollectionLayout from "../ResumeCollectionLayout";
import ResumeTagList from "../ResumeTagList";
import {
  getPreviewTargetAttributes,
  getResumeSectionClassName,
  getSkillGroupScore,
} from "../resumeSectionView.helpers";
import { ResumeSectionHeading } from "../ResumeSectionHeading";
import type { ResumeSectionViewProps } from "../resumeSectionView.types";

export function ResumeSkillsView({ resume, printMode, highlightedPreviewTargetId }: ResumeSectionViewProps) {
  const appearance = resolveResumeSectionAppearance(resume.design, "skills");
  const layout = resolveResumeSectionContentLayout(resume.design, "skills");

  return (
    <section id="skills" className={getResumeSectionClassName(printMode)}>
      <ResumeSectionHeading as="h2" glyph="skills" provider={appearance.iconProvider} className="p-resume-section__title">
        Skills
      </ResumeSectionHeading>
      <ResumeCollectionLayout
        layout={layout === "timeline" ? "horizontal" : layout}
        items={resume.skills}
        getScore={getSkillGroupScore}
        renderItem={(group, groupIndex, itemClassName) => (
          <article key={`${group.group}-${groupIndex}`} className={classNames("c-card", "c-card--soft", "p-resume-skill-group", itemClassName)}>
            <h3 {...getPreviewTargetAttributes(`skills.${groupIndex}.group`, highlightedPreviewTargetId)}>{group.group}</h3>
            {group.items.map((item, itemIndex) => (
              <div key={item.title} className="o-stack">
                <div {...getPreviewTargetAttributes(`skills.${groupIndex}.item.${itemIndex}.title`, highlightedPreviewTargetId)}>
                  <strong>{item.title}</strong>
                </div>
                {item.list.length ? (
                  <div {...getPreviewTargetAttributes(`skills.${groupIndex}.item.${itemIndex}.tags`, highlightedPreviewTargetId)}>
                    <ResumeTagList items={item.list} sectionId="skills" design={resume.design} />
                  </div>
                ) : null}
                {item.description?.length ? (
                  <ul className="p-resume-list" {...getPreviewTargetAttributes(`skills.${groupIndex}.item.${itemIndex}.notes`, highlightedPreviewTargetId)}>
                    {item.description.map((description) => <li key={description}>{description}</li>)}
                  </ul>
                ) : null}
              </div>
            ))}
          </article>
        )}
      />
    </section>
  );
}
