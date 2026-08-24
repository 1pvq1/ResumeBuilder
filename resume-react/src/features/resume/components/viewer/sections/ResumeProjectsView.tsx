import { classNames } from "../../../../../shared/lib/classNames";
import { resolveResumeSectionAppearance, resolveResumeSectionContentLayout } from "../../../resumeDesign";
import ResumeCollectionLayout from "../ResumeCollectionLayout";
import ResumeTagList from "../ResumeTagList";
import {
  getPreviewTargetAttributes,
  getProjectScore,
  getResumeSectionClassName,
  splitProjectTech,
} from "../resumeSectionView.helpers";
import { ResumeSectionHeading } from "../ResumeSectionHeading";
import type { ResumeSectionViewProps } from "../resumeSectionView.types";

export function ResumeProjectsView({ resume, printMode, highlightedPreviewTargetId }: ResumeSectionViewProps) {
  const appearance = resolveResumeSectionAppearance(resume.design, "projects");
  const layout = resolveResumeSectionContentLayout(resume.design, "projects");

  return (
    <section id="projects" className={getResumeSectionClassName(printMode)}>
      <ResumeSectionHeading as="h2" glyph="projects" provider={appearance.iconProvider} className="p-resume-section__title">
        Projects
      </ResumeSectionHeading>
      <ResumeCollectionLayout
        layout={layout === "timeline" ? "vertical" : layout}
        items={resume.projects}
        getScore={getProjectScore}
        renderItem={(project, projectIndex, itemClassName) => (
          <article key={`${project.title}-${project.time}-${projectIndex}`} className={classNames("o-stack", "p-resume-project", itemClassName)}>
            <div className="o-cluster" {...getPreviewTargetAttributes(`projects.${projectIndex}.heading`, highlightedPreviewTargetId)}>
              <h3>{project.title}</h3>
              <span className="p-resume-hero__meta">{project.time}</span>
            </div>
            <p className="p-resume-hero__meta" {...getPreviewTargetAttributes(`projects.${projectIndex}.summary`, highlightedPreviewTargetId)}>{project.summary}</p>
            {project.repoUrl ? (
              <p className="p-resume-project__repo-line" {...getPreviewTargetAttributes(`projects.${projectIndex}.repo`, highlightedPreviewTargetId)}>
                <strong>Git Repository</strong>
                <a href={project.repoUrl} target="_blank" rel="noreferrer">{project.repoUrl}</a>
              </p>
            ) : null}
            {project.tech ? (
              <div className="p-resume-project__tech-row" {...getPreviewTargetAttributes(`projects.${projectIndex}.tech`, highlightedPreviewTargetId)}>
                <ResumeSectionHeading glyph="projectTech" provider={appearance.iconProvider} className="p-resume-inline-heading">
                  Tech Stack
                </ResumeSectionHeading>
                <ResumeTagList items={splitProjectTech(project.tech)} sectionId="projects" design={resume.design} />
              </div>
            ) : null}
            <ul className="p-resume-list" {...getPreviewTargetAttributes(`projects.${projectIndex}.contributions`, highlightedPreviewTargetId)}>
              {project.contribution.map((contribution) => <li key={contribution}>{contribution}</li>)}
            </ul>
          </article>
        )}
      />
    </section>
  );
}
