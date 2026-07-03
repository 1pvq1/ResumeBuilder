import { useState } from "react";
import CyberpunkAvatarFrame from "../../../../shared/ui/CyberpunkAvatarFrame";
import { classNames } from "../../../../shared/lib/classNames";
import CyberpunkTimeline from "../../../../shared/ui/CyberpunkTimeline";
import { useAppPreferences } from "../../../../app/preferences/AppPreferencesProvider";
import { resolveTimelineAppearance } from "../../../../app/preferences/timelineAppearance";
import { deriveResumeExpertise, isSectionVisible, type RenderableResume } from "../../mappers/resumeRender.mapper";
import { resolveResumeSectionAppearance } from "../../resumeDesign";
import { describeResumeNameStyle, formatResumeDisplayName } from "../../resumeIdentity";
import ResumeIcon, { type ResumeSemanticIconId } from "./ResumeIcon";
import ResumeTagList from "./ResumeTagList";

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

  if (!src || hidden) {
    return null;
  }

  return (
    <img
      src={src}
      alt={alt}
      className="p-resume-certificate__image"
      loading="lazy"
      onError={() => setHidden(true)}
    />
  );
}

function splitProjectTech(tech: string) {
  return tech
    .split(/\s*\+\s*|\s*,\s*/)
    .map((item) => item.trim())
    .filter(Boolean);
}

function AboutContactItem({
  glyph,
  provider,
  label,
  value,
  href,
}: {
  glyph: ResumeSemanticIconId;
  provider: RenderableResume["design"]["iconProvider"];
  label: string;
  value: string;
  href: string;
}) {
  return (
    <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel={href.startsWith("http") ? "noreferrer" : undefined} className="p-resume-contact-panel__item">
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

function AboutExpertiseShowcase({ expertise, resume }: { expertise: string[]; resume: RenderableResume }) {
  const { featured, supportingRows } = splitAboutExpertiseRows(expertise);
  const appearance = resolveResumeSectionAppearance(resume.design, "about");

  return (
    <div className="o-stack p-resume-about__expertise">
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

export default function ResumeSections({ resume, printMode = false }: { resume: RenderableResume; printMode?: boolean }) {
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

  return (
    <>
      {isSectionVisible(resume.sectionVisibility, "about") ? (
        <section id="about" className={classNames("c-card", "p-resume-section", "p-resume-about", printMode && "print-card")}>
          <h2 className="p-resume-section__title">About</h2>

          <div className="p-resume-about__layout">
            <div className="p-resume-about__summary">
              <div className="p-resume-about__identity">
                <CyberpunkAvatarFrame
                  src={resume.about.avatar}
                  alt={displayName}
                  size={printMode ? "var(--resume-avatar-size-print, 80px)" : "var(--resume-avatar-size, 96px)"}
                />
                <div className="o-stack">
                  <IconHeading as="h3" glyph="aboutProfile" provider={aboutAppearance.iconProvider} className="p-resume-section__subtitle">
                    Personal Profile
                  </IconHeading>
                  <div className="o-stack">
                    <h3 className="p-resume-about__name">{displayName}</h3>
                    <p className="p-resume-about__name-style">{describeResumeNameStyle(resume.about.englishNameStyle)}</p>
                    {resume.about.title ? <p className="p-resume-about__role">{resume.about.title}</p> : null}
                  </div>
                </div>
              </div>

              {resume.viewerEyebrow ? (
                <div className="o-stack">
                  <strong className="p-resume-about__label">Career Summary</strong>
                  <p className="p-resume-hero__meta">{resume.viewerEyebrow}</p>
                </div>
              ) : null}

              {resume.about.description ? (
                <div className="o-stack">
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
                      <AboutContactItem glyph="mail" provider={aboutAppearance.iconProvider} label="Email" value={resume.about.email} href={`mailto:${resume.about.email}`} />
                    ) : null}
                    {resume.about.github ? (
                      <AboutContactItem glyph="link" provider={aboutAppearance.iconProvider} label="Git Repositories" value={resume.about.github} href={resume.about.github} />
                    ) : null}
                    {resume.about.phone ? (
                      <AboutContactItem glyph="phone" provider={aboutAppearance.iconProvider} label="Phone" value={resume.about.phone} href={`tel:${resume.about.phone}`} />
                    ) : null}
                  </div>
                ) : null}

                {expertise.length ? (
                  <AboutExpertiseShowcase expertise={expertise} resume={resume} />
                ) : null}
              </div>
            ) : null}
          </div>
        </section>
      ) : null}

      {isSectionVisible(resume.sectionVisibility, "skills") ? (
        <section id="skills" className={classNames("c-card", "p-resume-section", printMode && "print-card")}>
          <IconHeading as="h2" glyph="skills" provider={skillsAppearance.iconProvider} className="p-resume-section__title">
            Skills
          </IconHeading>
          <div className="o-grid" data-columns="2">
            {resume.skills.map((group) => (
              <article key={group.group} className="c-card c-card--soft p-resume-skill-group">
                <h3>{group.group}</h3>
                {group.items.map((item) => (
                  <div key={item.title} className="o-stack">
                    <strong>{item.title}</strong>
                    {item.list.length ? <ResumeTagList items={item.list} sectionId="skills" design={resume.design} /> : null}
                    {item.description?.length ? (
                      <ul className="p-resume-list">
                        {item.description.map((description) => (
                          <li key={description}>{description}</li>
                        ))}
                      </ul>
                    ) : null}
                  </div>
                ))}
              </article>
            ))}
          </div>
        </section>
      ) : null}

      {isSectionVisible(resume.sectionVisibility, "projects") ? (
        <section id="projects" className={classNames("c-card", "p-resume-section", printMode && "print-card")}>
          <IconHeading as="h2" glyph="projects" provider={projectsAppearance.iconProvider} className="p-resume-section__title">
            Projects
          </IconHeading>
          <div className="p-resume-grid-list">
            {resume.projects.map((project) => (
              <article key={`${project.title}-${project.time}`} className="o-stack p-resume-project">
                <div className="o-cluster">
                  <h3>{project.title}</h3>
                  <span className="p-resume-hero__meta">{project.time}</span>
                </div>
                <p className="p-resume-hero__meta">{project.summary}</p>
                {project.repoUrl ? (
                  <p className="p-resume-project__repo-line">
                    <strong>Git Repository</strong>
                    <a href={project.repoUrl} target="_blank" rel="noreferrer">
                      {project.repoUrl}
                    </a>
                  </p>
                ) : null}
                {project.tech ? (
                  <div className="p-resume-project__tech-row">
                    <IconHeading glyph="projectTech" provider={projectsAppearance.iconProvider} className="p-resume-inline-heading">
                      Tech Stack
                    </IconHeading>
                    <ResumeTagList items={splitProjectTech(project.tech)} sectionId="projects" design={resume.design} />
                  </div>
                ) : null}
                <ul className="p-resume-list">
                  {project.contribution.map((contribution) => (
                    <li key={contribution}>{contribution}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>
      ) : null}

      {isSectionVisible(resume.sectionVisibility, "experience") ? (
        <section id="experience" className={classNames("c-card", "p-resume-section", printMode && "print-card")}>
          <IconHeading as="h2" glyph="experience" provider={experienceAppearance.iconProvider} className="p-resume-section__title">
            Experience
          </IconHeading>
          {printMode ? (
            <div className="p-resume-grid-list">
              {resume.experience.map((experience) => (
                <article key={`${experience.company}-${experience.time}`} className="o-stack">
                  <div className="o-cluster">
                    <h3>{experience.company}</h3>
                    <span className="p-resume-hero__meta">{experience.time}</span>
                  </div>
                  <p className="p-resume-hero__meta">{experience.role}</p>
                  <p className="p-resume-hero__meta">{experience.summary}</p>
                  <ul className="p-resume-list">
                    {experience.details.map((detail) => (
                      <li key={detail}>{detail}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          ) : (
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
            />
          )}
        </section>
      ) : null}

      {isSectionVisible(resume.sectionVisibility, "education") ? (
        <section id="education" className={classNames("c-card", "p-resume-section", printMode && "print-card")}>
          <IconHeading as="h2" glyph="education" provider={educationAppearance.iconProvider} className="p-resume-section__title">
            Education
          </IconHeading>
          <div className="p-resume-grid-list">
            {resume.education.map((education) => (
              <article key={`${education.school}-${education.time}`} className="o-stack">
                <div className="o-cluster">
                  <h3>{education.school}</h3>
                  <span className="p-resume-hero__meta">{education.time}</span>
                </div>
                <p className="p-resume-hero__meta">
                  {education.major} · {education.degree}
                </p>
                <ul className="p-resume-list">
                  {education.details.map((detail) => (
                    <li key={detail}>{detail}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>
      ) : null}

      {isSectionVisible(resume.sectionVisibility, "certificates") ? (
        <section id="certificates" className={classNames("c-card", "p-resume-section", printMode && "print-card")}>
          <IconHeading as="h2" glyph="certificates" provider={certificatesAppearance.iconProvider} className="p-resume-section__title">
            Certificates
          </IconHeading>
          {resume.certificates.length ? (
            <div className="p-resume-grid-list">
              {resume.certificates.map((certificate) => (
                <article key={`${certificate.name}-${certificate.id ?? certificate.time ?? ""}`} className="o-stack p-resume-certificate">
                  <CertificateImage src={certificate.img} alt={certificate.name || "Certificate"} />
                  <div className="o-stack">
                    <h3>{certificate.name}</h3>
                    <p className="p-resume-hero__meta">
                      {[certificate.org, certificate.time, certificate.id].filter(Boolean).join(" · ")}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <p className="p-resume-hero__meta">No certificates listed for this resume.</p>
          )}
        </section>
      ) : null}
    </>
  );
}
