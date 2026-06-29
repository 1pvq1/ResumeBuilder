import { useState } from "react";
import CyberpunkAvatarFrame from "../../../../shared/ui/CyberpunkAvatarFrame";
import CyberpunkGlyph, { type CyberpunkGlyphName } from "../../../../shared/ui/CyberpunkGlyph";
import { classNames } from "../../../../shared/lib/classNames";
import TagList from "../../../../shared/ui/TagList";
import CyberpunkTimeline from "../../../../shared/ui/CyberpunkTimeline";
import { useAppPreferences } from "../../../../app/preferences/AppPreferencesProvider";
import { resolveTimelineAppearance } from "../../../../app/preferences/timelineAppearance";
import { resumeRendererGlyphs } from "../../config";
import { deriveResumeExpertise, isSectionVisible, type RenderableResume } from "../../mappers/resumeRender.mapper";
import { describeResumeNameStyle, formatResumeDisplayName } from "../../resumeIdentity";

function IconHeading({
  as: Tag = "div",
  glyph,
  children,
  className,
}: {
  as?: "div" | "h2" | "h3";
  glyph: keyof typeof resumeRendererGlyphs;
  children: string;
  className?: string;
}) {
  return (
    <Tag className={classNames("p-resume-icon-heading", className)}>
      <span className="p-resume-icon-heading__glyph">
        <CyberpunkGlyph name={resumeRendererGlyphs[glyph]} />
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
  label,
  value,
  href,
}: {
  glyph: CyberpunkGlyphName;
  label: string;
  value: string;
  href: string;
}) {
  return (
    <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel={href.startsWith("http") ? "noreferrer" : undefined} className="p-resume-contact-panel__item">
      <span className="p-resume-contact-panel__heading">
        <CyberpunkGlyph name={glyph} className="p-resume-contact-panel__glyph" />
        <strong className="p-resume-contact-panel__label">{label}</strong>
      </span>
      <span className="p-resume-contact-panel__value">{value}</span>
    </a>
  );
}

export default function ResumeSections({ resume, printMode = false }: { resume: RenderableResume; printMode?: boolean }) {
  const expertise = deriveResumeExpertise(resume);
  const displayName = formatResumeDisplayName(resume.about) || resume.printTitle;
  const { cyberpunk } = useAppPreferences();
  const timelineAppearance = resolveTimelineAppearance(cyberpunk, "resume");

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
                  <IconHeading as="h3" glyph="aboutProfile" className="p-resume-section__subtitle">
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
                      <AboutContactItem glyph="mail" label="Email" value={resume.about.email} href={`mailto:${resume.about.email}`} />
                    ) : null}
                    {resume.about.github ? (
                      <AboutContactItem glyph="link" label="Git Repositories" value={resume.about.github} href={resume.about.github} />
                    ) : null}
                    {resume.about.phone ? (
                      <AboutContactItem glyph="phone" label="Phone" value={resume.about.phone} href={`tel:${resume.about.phone}`} />
                    ) : null}
                  </div>
                ) : null}

                {expertise.length ? (
                  <div className="o-stack p-resume-about__expertise">
                    <IconHeading glyph="skillTags" className="p-resume-inline-heading">
                      Skills &amp; Expertise
                    </IconHeading>
                    <TagList items={expertise} />
                  </div>
                ) : null}
              </div>
            ) : null}
          </div>
        </section>
      ) : null}

      {isSectionVisible(resume.sectionVisibility, "skills") ? (
        <section id="skills" className={classNames("c-card", "p-resume-section", printMode && "print-card")}>
          <IconHeading as="h2" glyph="skills" className="p-resume-section__title">
            Skills
          </IconHeading>
          <div className="o-grid" data-columns="2">
            {resume.skills.map((group) => (
              <article key={group.group} className="c-card c-card--soft p-resume-skill-group">
                <h3>{group.group}</h3>
                {group.items.map((item) => (
                  <div key={item.title} className="o-stack">
                    <strong>{item.title}</strong>
                    {item.list.length ? <TagList items={item.list} /> : null}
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
          <IconHeading as="h2" glyph="projects" className="p-resume-section__title">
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
                    <IconHeading glyph="projectTech" className="p-resume-inline-heading">
                      Tech Stack
                    </IconHeading>
                    <TagList items={splitProjectTech(project.tech)} />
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
          <IconHeading as="h2" glyph="experience" className="p-resume-section__title">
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
          <IconHeading as="h2" glyph="education" className="p-resume-section__title">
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
          <IconHeading as="h2" glyph="certificates" className="p-resume-section__title">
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
