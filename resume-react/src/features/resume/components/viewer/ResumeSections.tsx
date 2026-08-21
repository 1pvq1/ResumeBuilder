import { useEffect, useState } from "react";
import CyberpunkAvatarFrame from "../../../../shared/ui/CyberpunkAvatarFrame";
import { classNames } from "../../../../shared/lib/classNames";
import CyberpunkTimeline from "../../../../shared/ui/CyberpunkTimeline";
import { useAppPreferences } from "../../../../app/preferences/AppPreferencesProvider";
import { resolveTimelineAppearance } from "../../../../app/preferences/timelineAppearance";
import { deriveResumeExpertise, isSectionVisible, type RenderableResume } from "../../mappers/resumeRender.mapper";
import { scoreResumeCollectionContent } from "../../mappers/resumeCollectionLayout";
import { resolveResumeSectionAppearance, resolveResumeSectionContentLayout } from "../../resumeDesign";
import { describeResumeNameStyle, formatResumeDisplayName } from "../../resumeIdentity";
import ResumeIcon, { type ResumeSemanticIconId } from "./ResumeIcon";
import ResumeTagList from "./ResumeTagList";
import ResumeCollectionLayout from "./ResumeCollectionLayout";
import type { ResumeSectionId } from "../../../../content/types";

function IconHeading({
  as: Tag = "div",
  glyph,
  provider,
  children,
  className,
}: {
  as?: "div" | "h2" | "h3";
  glyph: ResumeSemanticIconId;
  provider: RenderableResume["design"]["iconProvider"];
  children: string;
  className?: string;
}) {
  return (
    <Tag className={classNames("p-resume-icon-heading", className)}>
      <span className="p-resume-icon-heading__glyph">
        <ResumeIcon iconId={glyph} provider={provider} />
      </span>
      <span>{children}</span>
    </Tag>
  );
}

function CertificateImage({ src, alt }: { src?: string; alt: string }) {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    setHidden(false);
  }, [src]);

  if (!src || hidden) {
    return null;
  }

  return (
    <figure className="p-resume-certificate__media">
      <img
        src={src}
        alt={alt}
        className="p-resume-certificate__image"
        loading="lazy"
        onError={() => setHidden(true)}
      />
    </figure>
  );
}

function splitProjectTech(tech: string) {
  return tech
    .split(/\s*\+\s*|\s*,\s*/)
    .map((item) => item.trim())
    .filter(Boolean);
}

function getSkillGroupScore(group: RenderableResume["skills"][number]) {
  return scoreResumeCollectionContent({
    text: [group.group, ...group.items.flatMap((item) => [item.title, ...item.list, ...(item.description ?? [])])],
    listItemCount: group.items.reduce((count, item) => count + item.list.length + (item.description?.length ?? 0), 0),
  });
}

function getProjectScore(project: RenderableResume["projects"][number]) {
  return scoreResumeCollectionContent({
    text: [project.title, project.time, project.tech, project.repoUrl, project.summary, ...project.contribution],
    listItemCount: project.contribution.length,
  });
}

function getExperienceScore(experience: RenderableResume["experience"][number]) {
  return scoreResumeCollectionContent({
    text: [experience.company, experience.role, experience.time, experience.summary, ...experience.details],
    listItemCount: experience.details.length,
  });
}

function getEducationScore(education: RenderableResume["education"][number]) {
  return scoreResumeCollectionContent({
    text: [education.school, education.major, education.degree, education.time, ...education.details],
    listItemCount: education.details.length,
  });
}

function getCertificateScore(certificate: RenderableResume["certificates"][number]) {
  return scoreResumeCollectionContent({
    text: [certificate.name, certificate.org, certificate.time, certificate.id],
    hasImage: Boolean(certificate.img),
  });
}

function AboutContactItem({
  glyph,
  provider,
  label,
  value,
  href,
  targetId,
  highlightedPreviewTargetId,
}: {
  glyph: ResumeSemanticIconId;
  provider: RenderableResume["design"]["iconProvider"];
  label: string;
  value: string;
  href: string;
  targetId: string;
  highlightedPreviewTargetId?: string | null;
}) {
  return (
    <a
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel={href.startsWith("http") ? "noreferrer" : undefined}
      className="p-resume-contact-panel__item"
      {...getPreviewTargetAttributes(targetId, highlightedPreviewTargetId)}
    >
      <span className="p-resume-contact-panel__heading">
        <ResumeIcon iconId={glyph} provider={provider} className="p-resume-contact-panel__glyph" />
        <strong className="p-resume-contact-panel__label">{label}</strong>
      </span>
      <span className="p-resume-contact-panel__value">{value}</span>
    </a>
  );
}

function splitAboutExpertiseRows(expertise: string[]) {
  const featured = expertise.slice(0, 3);
  const supporting = expertise.slice(3);

  if (!supporting.length) {
    return { featured, supportingRows: [] as string[][] };
  }

  if (supporting.length <= 3) {
    return { featured, supportingRows: [supporting] };
  }

  const rowSize = Math.ceil(supporting.length / 2);

  return {
    featured,
    supportingRows: [supporting.slice(0, rowSize), supporting.slice(rowSize)].filter((row) => row.length),
  };
}

function AboutExpertiseShowcase({
  expertise,
  resume,
  highlightedPreviewTargetId,
}: {
  expertise: string[];
  resume: RenderableResume;
  highlightedPreviewTargetId?: string | null;
}) {
  const { featured, supportingRows } = splitAboutExpertiseRows(expertise);
  const appearance = resolveResumeSectionAppearance(resume.design, "about");

  return (
    <div className="o-stack p-resume-about__expertise" {...getPreviewTargetAttributes("about.expertise", highlightedPreviewTargetId)}>
      <div className="p-resume-about__expertise-header">
        <IconHeading glyph="skillTags" provider={appearance.iconProvider} className="p-resume-inline-heading">
          Skills &amp; Expertise
        </IconHeading>
        <span className="p-resume-about__expertise-kicker">Primary toolkit</span>
      </div>

      <div className="p-resume-about__expertise-board">
        <div className="p-resume-about__expertise-featured">
          <ResumeTagList
            items={featured}
            sectionId="about"
            design={resume.design}
            className="p-resume-about__expertise-row p-resume-about__expertise-row--featured"
            itemClassName="p-resume-about__expertise-tag p-resume-about__expertise-tag--featured"
          />
        </div>

        {supportingRows.length ? (
          <div className="p-resume-about__expertise-supporting">
            {supportingRows.map((row, index) => (
              <ResumeTagList
                key={index}
                items={row}
                sectionId="about"
                design={resume.design}
                className="p-resume-about__expertise-row p-resume-about__expertise-row--supporting"
                itemClassName="p-resume-about__expertise-tag"
              />
            ))}
          </div>
        ) : null}
      </div>
    </div>
  );
}

export default function ResumeSections({
  resume,
  printMode = false,
  focusedSectionId,
  highlightedPreviewTargetId,
}: {
  resume: RenderableResume;
  printMode?: boolean;
  focusedSectionId?: ResumeSectionId;
  highlightedPreviewTargetId?: string | null;
}) {
  return (
    <ResumeSectionsContent
      resume={resume}
      printMode={printMode}
      focusedSectionId={focusedSectionId}
      highlightedPreviewTargetId={highlightedPreviewTargetId}
    />
  );
}

function shouldRenderFocusedSection(focusedSectionId: ResumeSectionId | undefined, sectionId: ResumeSectionId) {
  return !focusedSectionId || focusedSectionId === sectionId;
}

function getPreviewTargetAttributes(
  targetId: string | undefined,
  highlightedPreviewTargetId?: string | null,
): Record<string, string | undefined> {
  if (!targetId) {
    return {};
  }

  return {
    "data-preview-target": targetId,
    "data-preview-highlighted": highlightedPreviewTargetId === targetId ? "true" : undefined,
  };
}

export function ResumeSectionsContent({
  resume,
  printMode = false,
  focusedSectionId,
  highlightedPreviewTargetId,
}: {
  resume: RenderableResume;
  printMode?: boolean;
  focusedSectionId?: ResumeSectionId;
  highlightedPreviewTargetId?: string | null;
}) {
  const expertise = deriveResumeExpertise(resume);
  const displayName = formatResumeDisplayName(resume.about) || resume.printTitle;
  const { cyberpunk } = useAppPreferences();
  const timelineAppearance = resolveTimelineAppearance(cyberpunk, "resume");
  const aboutAppearance = resolveResumeSectionAppearance(resume.design, "about");
  const skillsAppearance = resolveResumeSectionAppearance(resume.design, "skills");
  const projectsAppearance = resolveResumeSectionAppearance(resume.design, "projects");
  const experienceAppearance = resolveResumeSectionAppearance(resume.design, "experience");
  const educationAppearance = resolveResumeSectionAppearance(resume.design, "education");
  const certificatesAppearance = resolveResumeSectionAppearance(resume.design, "certificates");
  const skillsLayout = resolveResumeSectionContentLayout(resume.design, "skills");
  const projectsLayout = resolveResumeSectionContentLayout(resume.design, "projects");
  const experienceLayout = resolveResumeSectionContentLayout(resume.design, "experience");
  const educationLayout = resolveResumeSectionContentLayout(resume.design, "education");
  const certificatesLayout = resolveResumeSectionContentLayout(resume.design, "certificates");

  return (
    <>
      {isSectionVisible(resume.sectionVisibility, "about") && shouldRenderFocusedSection(focusedSectionId, "about") ? (
        <section id="about" className={classNames("c-card", "p-resume-section", "p-resume-about", printMode && "print-card")}>
          <h2 className="p-resume-section__title">About</h2>

          <div className="p-resume-about__layout">
            <div className="p-resume-about__summary">
              <div className="p-resume-about__identity">
                <div {...getPreviewTargetAttributes("about.avatar", highlightedPreviewTargetId)}>
                  <CyberpunkAvatarFrame
                    src={resume.about.avatar}
                    alt={displayName}
                    size={printMode ? "var(--resume-avatar-size-print, 80px)" : "var(--resume-avatar-size, 96px)"}
                  />
                </div>
                <div className="o-stack">
                  <IconHeading as="h3" glyph="aboutProfile" provider={aboutAppearance.iconProvider} className="p-resume-section__subtitle">
                    Personal Profile
                  </IconHeading>
                  <div className="o-stack">
                    <div {...getPreviewTargetAttributes("about.name", highlightedPreviewTargetId)}>
                      <h3 className="p-resume-about__name">{displayName}</h3>
                    </div>
                    <p className="p-resume-about__name-style" {...getPreviewTargetAttributes("about.nameStyle", highlightedPreviewTargetId)}>
                      {describeResumeNameStyle(resume.about.englishNameStyle)}
                    </p>
                    {resume.about.title ? <p className="p-resume-about__role" {...getPreviewTargetAttributes("about.title", highlightedPreviewTargetId)}>{resume.about.title}</p> : null}
                  </div>
                </div>
              </div>

              {resume.viewerEyebrow ? (
                <div className="o-stack" {...getPreviewTargetAttributes("about.summary", highlightedPreviewTargetId)}>
                  <strong className="p-resume-about__label">Career Summary</strong>
                  <p className="p-resume-hero__meta">{resume.viewerEyebrow}</p>
                </div>
              ) : null}

              {resume.about.description ? (
                <div className="o-stack" {...getPreviewTargetAttributes("about.bio", highlightedPreviewTargetId)}>
                  <strong className="p-resume-about__label">Personal Bio</strong>
                  <p>{resume.about.description}</p>
                </div>
              ) : null}
            </div>

            {(resume.about.email || resume.about.github || resume.about.phone || expertise.length) ? (
              <div className="p-resume-about__details">
                {(resume.about.email || resume.about.github || resume.about.phone) ? (
                  <div className="c-card c-card--soft p-resume-contact-panel">
                    {resume.about.email ? (
                      <AboutContactItem glyph="mail" provider={aboutAppearance.iconProvider} label="Email" value={resume.about.email} href={`mailto:${resume.about.email}`} targetId="about.contact.email" highlightedPreviewTargetId={highlightedPreviewTargetId} />
                    ) : null}
                    {resume.about.github ? (
                      <AboutContactItem glyph="link" provider={aboutAppearance.iconProvider} label="Git Repositories" value={resume.about.github} href={resume.about.github} targetId="about.contact.github" highlightedPreviewTargetId={highlightedPreviewTargetId} />
                    ) : null}
                    {resume.about.phone ? (
                      <AboutContactItem glyph="phone" provider={aboutAppearance.iconProvider} label="Phone" value={resume.about.phone} href={`tel:${resume.about.phone}`} targetId="about.contact.phone" highlightedPreviewTargetId={highlightedPreviewTargetId} />
                    ) : null}
                  </div>
                ) : null}

                {expertise.length ? (
                  <AboutExpertiseShowcase expertise={expertise} resume={resume} highlightedPreviewTargetId={highlightedPreviewTargetId} />
                ) : null}
              </div>
            ) : null}
          </div>
        </section>
      ) : null}

      {isSectionVisible(resume.sectionVisibility, "skills") && shouldRenderFocusedSection(focusedSectionId, "skills") ? (
        <section id="skills" className={classNames("c-card", "p-resume-section", printMode && "print-card")}>
          <IconHeading as="h2" glyph="skills" provider={skillsAppearance.iconProvider} className="p-resume-section__title">
            Skills
          </IconHeading>
          <ResumeCollectionLayout
            layout={skillsLayout === "timeline" ? "horizontal" : skillsLayout}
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
                        {item.description.map((description) => (
                          <li key={description}>{description}</li>
                        ))}
                      </ul>
                    ) : null}
                  </div>
                ))}
              </article>
            )}
          />
        </section>
      ) : null}

      {isSectionVisible(resume.sectionVisibility, "projects") && shouldRenderFocusedSection(focusedSectionId, "projects") ? (
        <section id="projects" className={classNames("c-card", "p-resume-section", printMode && "print-card")}>
          <IconHeading as="h2" glyph="projects" provider={projectsAppearance.iconProvider} className="p-resume-section__title">
            Projects
          </IconHeading>
          <ResumeCollectionLayout
            layout={projectsLayout === "timeline" ? "vertical" : projectsLayout}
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
                    <a href={project.repoUrl} target="_blank" rel="noreferrer">
                      {project.repoUrl}
                    </a>
                  </p>
                ) : null}
                {project.tech ? (
                  <div className="p-resume-project__tech-row" {...getPreviewTargetAttributes(`projects.${projectIndex}.tech`, highlightedPreviewTargetId)}>
                    <IconHeading glyph="projectTech" provider={projectsAppearance.iconProvider} className="p-resume-inline-heading">
                      Tech Stack
                    </IconHeading>
                    <ResumeTagList items={splitProjectTech(project.tech)} sectionId="projects" design={resume.design} />
                  </div>
                ) : null}
                <ul className="p-resume-list" {...getPreviewTargetAttributes(`projects.${projectIndex}.contributions`, highlightedPreviewTargetId)}>
                  {project.contribution.map((contribution) => (
                    <li key={contribution}>{contribution}</li>
                  ))}
                </ul>
              </article>
            )}
          />
        </section>
      ) : null}

      {isSectionVisible(resume.sectionVisibility, "experience") && shouldRenderFocusedSection(focusedSectionId, "experience") ? (
        <section id="experience" className={classNames("c-card", "p-resume-section", printMode && "print-card")}>
          <IconHeading as="h2" glyph="experience" provider={experienceAppearance.iconProvider} className="p-resume-section__title">
            Experience
          </IconHeading>
          {experienceLayout === "timeline" && !printMode ? (
            <CyberpunkTimeline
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
              layout={experienceLayout === "timeline" ? "vertical" : experienceLayout}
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
                    {experience.details.map((detail) => (
                      <li key={detail}>{detail}</li>
                    ))}
                  </ul>
                </article>
              )}
            />
          )}
        </section>
      ) : null}

      {isSectionVisible(resume.sectionVisibility, "education") && shouldRenderFocusedSection(focusedSectionId, "education") ? (
        <section id="education" className={classNames("c-card", "p-resume-section", printMode && "print-card")}>
          <IconHeading as="h2" glyph="education" provider={educationAppearance.iconProvider} className="p-resume-section__title">
            Education
          </IconHeading>
          <ResumeCollectionLayout
            layout={educationLayout === "timeline" ? "vertical" : educationLayout}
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
                  {education.details.map((detail) => (
                    <li key={detail}>{detail}</li>
                  ))}
                </ul>
              </article>
            )}
          />
        </section>
      ) : null}

      {isSectionVisible(resume.sectionVisibility, "certificates") && shouldRenderFocusedSection(focusedSectionId, "certificates") ? (
        <section id="certificates" className={classNames("c-card", "p-resume-section", printMode && "print-card")}>
          <IconHeading as="h2" glyph="certificates" provider={certificatesAppearance.iconProvider} className="p-resume-section__title">
            Certificates
          </IconHeading>
          {resume.certificates.length ? (
            <ResumeCollectionLayout
              layout={certificatesLayout === "timeline" ? "vertical" : certificatesLayout}
              items={resume.certificates}
              getScore={getCertificateScore}
              renderItem={(certificate, certificateIndex, itemClassName) => (
                <article
                  key={`${certificate.name}-${certificate.id ?? certificate.time ?? ""}-${certificateIndex}`}
                  className={classNames("o-stack", "p-resume-certificate", itemClassName)}
                  {...getPreviewTargetAttributes(`certificates.${certificateIndex}.card`, highlightedPreviewTargetId)}
                >
                  <CertificateImage src={certificate.img} alt={certificate.name || "Certificate"} />
                  <div className="o-stack">
                    <h3 {...getPreviewTargetAttributes(`certificates.${certificateIndex}.heading`, highlightedPreviewTargetId)}>{certificate.name}</h3>
                    <p className="p-resume-hero__meta" {...getPreviewTargetAttributes(`certificates.${certificateIndex}.meta`, highlightedPreviewTargetId)}>
                      {[certificate.org, certificate.time, certificate.id].filter(Boolean).join(" · ")}
                    </p>
                  </div>
                </article>
              )}
            />
          ) : (
            <p className="p-resume-hero__meta">No certificates listed for this resume.</p>
          )}
        </section>
      ) : null}
    </>
  );
}
