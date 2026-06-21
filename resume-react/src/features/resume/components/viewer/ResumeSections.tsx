import { classNames } from "../../../../shared/lib/classNames";
import TagList from "../../../../shared/ui/TagList";
import CyberpunkTimeline from "../../../../shared/ui/CyberpunkTimeline";
import { isSectionVisible, type RenderableResume } from "../../mappers/resumeRender.mapper";

export default function ResumeSections({ resume, printMode = false }: { resume: RenderableResume; printMode?: boolean }) {
  return (
    <>
      {isSectionVisible(resume.sectionVisibility, "about") ? (
        <section id="about" className={classNames("c-card", "p-resume-section", printMode && "print-card")}>
          <h2 className="p-resume-section__title">About</h2>
          <div className="o-stack">
            <p className="p-resume-hero__meta">{resume.about.description}</p>
            <div className="o-cluster">
              {resume.about.email ? <span>{resume.about.email}</span> : null}
              {resume.about.phone ? <span>{resume.about.phone}</span> : null}
              {resume.about.github ? <span>{resume.about.github}</span> : null}
            </div>
          </div>
        </section>
      ) : null}

      {isSectionVisible(resume.sectionVisibility, "skills") ? (
        <section id="skills" className={classNames("c-card", "p-resume-section", printMode && "print-card")}>
          <h2 className="p-resume-section__title">Skills</h2>
          <div className="o-grid" data-columns="2">
            {resume.skills.map((group) => (
              <article key={group.group} className="c-card c-card--soft p-resume-skill-group">
                <h3>{group.group}</h3>
                {group.items.map((item) => (
                  <div key={item.title} className="o-stack">
                    <strong>{item.title}</strong>
                    <TagList items={item.list} />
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
          <h2 className="p-resume-section__title">Projects</h2>
          <div className="p-resume-grid-list">
            {resume.projects.map((project) => (
              <article key={`${project.title}-${project.time}`} className="o-stack">
                <div className="o-cluster">
                  <h3>{project.title}</h3>
                  <span className="p-resume-hero__meta">{project.time}</span>
                </div>
                <p className="p-resume-hero__meta">{project.summary}</p>
                {project.tech ? (
                  <TagList
                    items={project.tech
                      .split(/\s*\+\s*|\s*,\s*/)
                      .map((item) => item.trim())
                      .filter(Boolean)}
                  />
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
          <h2 className="p-resume-section__title">Experience</h2>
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
                title: experience.company,
                subtitle: experience.role,
                meta: experience.time,
                body: experience.summary,
                details: experience.details,
              }))}
            />
          )}
        </section>
      ) : null}

      {isSectionVisible(resume.sectionVisibility, "education") ? (
        <section id="education" className={classNames("c-card", "p-resume-section", printMode && "print-card")}>
          <h2 className="p-resume-section__title">Education</h2>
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
          <h2 className="p-resume-section__title">Certificates</h2>
          {resume.certificates.length ? (
            <div className="p-resume-grid-list">
              {resume.certificates.map((certificate) => (
                <article key={`${certificate.name}-${certificate.id ?? certificate.time ?? ""}`} className="o-stack">
                  <h3>{certificate.name}</h3>
                  <p className="p-resume-hero__meta">
                    {[certificate.org, certificate.time, certificate.id].filter(Boolean).join(" · ")}
                  </p>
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
