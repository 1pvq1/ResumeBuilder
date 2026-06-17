import { Link, Navigate, useParams } from "react-router-dom";
import { getResumeProfile, listResumeProfiles, normalizeResumeProfileId } from "../../content/resumes";
import { resumeSectionNav, resumeTemplates } from "./config";
import TagList from "../../shared/ui/TagList";
import CyberpunkAvatarFrame from "../../shared/ui/CyberpunkAvatarFrame";
import CyberpunkTimeline from "../../shared/ui/CyberpunkTimeline";
import "./components/resume-tabs.component.css";
import "./components/resume-anchor.component.css";
import "./patterns/resume-hero.pattern.css";
import "./patterns/resume-section.pattern.css";
import "./pages/resume.page.css";
import "./pages/resume-print.page.css";

export function ResumeIndexPage() {
  const profiles = listResumeProfiles();

  return (
    <div className="o-container pg-resume-index">
      <section className="c-card c-card--hero pg-resume-index__hero">
        <div className="o-stack">
          <span className="pg-resume-index__eyebrow">Resume Templates</span>
          <h1>Choose a resume view</h1>
          <p className="p-resume-hero__meta">
            Select one of the three existing resume templates to open a focused full-screen viewer.
          </p>
        </div>
      </section>

      <section className="o-grid pg-resume-index__grid" data-columns="3" aria-label="Resume templates">
        {resumeTemplates.map((template) => {
          const profile = profiles.find((entry) => entry.id === template.id);

          if (!profile) {
            return null;
          }

          return (
            <Link
              key={profile.id}
              to={`/resume/${profile.id}`}
              className="c-card pg-resume-template-card"
              aria-label={`Open ${profile.label}`}
            >
              <div className="pg-resume-template-card__body">
                <span className="pg-resume-template-card__eyebrow">{profile.shortLabel}</span>
                <h2>{profile.label}</h2>
                <p className="p-resume-hero__meta">{profile.professionalFocus}</p>
              </div>
              <span className="pg-resume-template-card__action">View resume</span>
            </Link>
          );
        })}
      </section>
    </div>
  );
}

function ResumeSections({ profileId, printMode = false }: { profileId: string; printMode?: boolean }) {
  const profile = getResumeProfile(profileId);

  if (!profile) {
    return null;
  }

  return (
    <>
      {!printMode ? (
        <section className="c-card c-card--hero p-resume-hero">
          <div className="p-resume-hero__header">
            <CyberpunkAvatarFrame src={profile.about.avatar} alt={profile.about.name} size="88px" />
            <div className="o-stack">
              <span className="p-resume-hero__meta">{profile.professionalFocus}</span>
              <h1>{profile.about.name}</h1>
              <p className="p-resume-hero__meta">{profile.about.title}</p>
              <p className="p-resume-hero__meta">{profile.about.description}</p>
            </div>
          </div>

          <div className="p-resume-hero__actions">
            <a href={`mailto:${profile.about.email}`} className="c-button c-button--secondary">
              {profile.about.email}
            </a>
            <a href={profile.about.github} target="_blank" rel="noreferrer" className="c-button c-button--secondary">
              GitHub
            </a>
            <Link to={`/resume/${profile.id}/print`} className="c-button c-button--primary u-hide-print">
              Print Version
            </Link>
          </div>
        </section>
      ) : null}

      <section id="about" className={`c-card p-resume-section ${printMode ? "print-card" : ""}`}>
        <h2 className="p-resume-section__title">About</h2>
        <div className="o-stack">
          <p className="p-resume-hero__meta">{profile.about.description}</p>
          <div className="o-cluster">
            <span>{profile.about.email}</span>
            <span>{profile.about.phone}</span>
            <span>{profile.about.github}</span>
          </div>
        </div>
      </section>

      <section id="skills" className={`c-card p-resume-section ${printMode ? "print-card" : ""}`}>
        <h2 className="p-resume-section__title">Skills</h2>
        <div className="o-grid" data-columns="2">
          {profile.skills.map((group) => (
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

      <section id="projects" className={`c-card p-resume-section ${printMode ? "print-card" : ""}`}>
        <h2 className="p-resume-section__title">Projects</h2>
        <div className="p-resume-grid-list">
          {profile.projects.map((project) => (
            <article key={project.title} className="o-stack">
              <div className="o-cluster">
                <h3>{project.title}</h3>
                <span className="p-resume-hero__meta">{project.time}</span>
              </div>
              <p className="p-resume-hero__meta">{project.summary}</p>
              <TagList items={project.tech.split(/\s*\+\s*|\s*,\s*/).map((item) => item.trim()).filter(Boolean)} />
              <ul className="p-resume-list">
                {project.contribution.map((contribution) => (
                  <li key={contribution}>{contribution}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section id="experience" className={`c-card p-resume-section ${printMode ? "print-card" : ""}`}>
        <h2 className="p-resume-section__title">Experience</h2>
        {printMode ? (
          <div className="p-resume-grid-list">
            {profile.experience.map((experience) => (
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
            items={profile.experience.map((experience) => ({
              title: experience.company,
              subtitle: experience.role,
              meta: experience.time,
              body: experience.summary,
              details: experience.details,
            }))}
          />
        )}
      </section>

      <section id="education" className={`c-card p-resume-section ${printMode ? "print-card" : ""}`}>
        <h2 className="p-resume-section__title">Education</h2>
        <div className="p-resume-grid-list">
          {profile.education.map((education) => (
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

      <section id="certificates" className={`c-card p-resume-section ${printMode ? "print-card" : ""}`}>
        <h2 className="p-resume-section__title">Certificates</h2>
        {profile.certificates.length ? (
          <div className="p-resume-grid-list">
            {profile.certificates.map((certificate) => (
              <article key={certificate.name} className="o-stack">
                <h3>{certificate.name}</h3>
                <p className="p-resume-hero__meta">
                  {[certificate.org, certificate.time, certificate.id].filter(Boolean).join(" · ")}
                </p>
              </article>
            ))}
          </div>
        ) : (
          <p className="p-resume-hero__meta">No certificates listed for this profile.</p>
        )}
      </section>
    </>
  );
}

export default function ResumePage() {
  const { profileId } = useParams();
  const normalizedProfileId = normalizeResumeProfileId(profileId);

  if (!normalizedProfileId) {
    return <Navigate to="/resume" replace />;
  }

  if (profileId && profileId !== normalizedProfileId) {
    return <Navigate to={`/resume/${normalizedProfileId}`} replace />;
  }

  return (
    <div className="pg-resume-viewer">
      <header className="pg-resume-viewer__topbar">
        <div className="o-container pg-resume-viewer__topbar-inner">
          <Link to="/resume" className="c-button c-button--secondary pg-resume-viewer__back">
            All templates
          </Link>

          <nav className="c-resume-anchor-nav" aria-label="Resume sections">
            {resumeSectionNav.map((section) => (
              <a key={section.id} href={`#${section.id}`} className="c-resume-anchor-nav__link">
                {section.label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <main className="o-container pg-resume-viewer__content">
        <ResumeSections profileId={normalizedProfileId} />
      </main>
    </div>
  );
}

export function ResumePrintPage() {
  const { profileId } = useParams();
  const normalizedProfileId = normalizeResumeProfileId(profileId);

  if (!normalizedProfileId) {
    return <Navigate to="/resume/general/print" replace />;
  }

  if (profileId && profileId !== normalizedProfileId) {
    return <Navigate to={`/resume/${normalizedProfileId}/print`} replace />;
  }

  const profile = getResumeProfile(normalizedProfileId);

  if (!profile) {
    return <Navigate to="/resume/general/print" replace />;
  }

  return (
    <div className="o-container">
      <div className="pg-resume__print-controls u-hide-print">
        <Link to={`/resume/${profile.id}`} className="c-button c-button--secondary">
          Back to interactive view
        </Link>
      </div>

      <article className="pg-resume-print print-page">
        <header className="c-card p-resume-section print-card">
          <h1>{profile.printTitle}</h1>
          <p className="p-resume-hero__meta">{profile.about.name}</p>
          <p className="p-resume-hero__meta">{profile.about.title}</p>
          <p className="p-resume-hero__meta">
            {profile.about.email} · {profile.about.phone} · {profile.about.github}
          </p>
        </header>

        <ResumeSections profileId={normalizedProfileId} printMode />
      </article>
    </div>
  );
}
