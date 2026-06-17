import { Link, NavLink, Navigate, useParams } from "react-router-dom";
import { getResumeProfile, normalizeResumeProfileId } from "../../content/resumes";
import { resumeSectionNav, resumeTabs } from "./config";
import TagList from "../../shared/ui/TagList";
import "./components/resume-tabs.component.css";
import "./components/resume-anchor.component.css";
import "./patterns/resume-hero.pattern.css";
import "./patterns/resume-section.pattern.css";
import "./pages/resume.page.css";
import "./pages/resume-print.page.css";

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
            <img src={profile.about.avatar} alt={profile.about.name} className="p-resume-hero__avatar" />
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
    return <Navigate to="/resume/general" replace />;
  }

  if (profileId && profileId !== normalizedProfileId) {
    return <Navigate to={`/resume/${normalizedProfileId}`} replace />;
  }

  return (
    <div className="o-container pg-resume">
      <section className="c-card p-resume-section">
        <div className="c-resume-tabs">
          {resumeTabs.map((tab) => (
            <NavLink
              key={tab.id}
              to={`/resume/${tab.id}`}
              className={({ isActive }) => `c-resume-tabs__link ${isActive ? "c-resume-tabs__link--active" : ""}`}
            >
              {tab.label}
            </NavLink>
          ))}
        </div>
      </section>

      <div className="c-card p-resume-section pg-resume__anchor-wrap u-hide-print">
        <nav className="c-resume-anchor-nav" aria-label="Resume sections">
          {resumeSectionNav.map((section) => (
            <a key={section.id} href={`#${section.id}`} className="c-resume-anchor-nav__link">
              {section.label}
            </a>
          ))}
        </nav>
      </div>

      <ResumeSections profileId={normalizedProfileId} />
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
