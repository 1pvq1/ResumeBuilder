import { Link, NavLink, Navigate, useParams } from "react-router-dom";
import { getResumeProfile, normalizeResumeProfileId } from "../../content/resumes";
import { resumeSectionNav, resumeTabs } from "./config";
import TagList from "../../shared/ui/TagList";
import styles from "./ResumePage.module.css";

function ResumeSections({ profileId, printMode = false }: { profileId: string; printMode?: boolean }) {
  const profile = getResumeProfile(profileId);

  if (!profile) {
    return null;
  }

  return (
    <>
      {!printMode ? (
        <section className={styles.hero}>
          <div className={styles.heroHeader}>
            <img src={profile.about.avatar} alt={profile.about.name} className={styles.avatar} />
            <div className="o-stack">
              <span className={styles.meta}>{profile.professionalFocus}</span>
              <h1>{profile.about.name}</h1>
              <p className={styles.meta}>{profile.about.title}</p>
              <p className={styles.meta}>{profile.about.description}</p>
            </div>
          </div>

          <div className={styles.heroActions}>
            <a href={`mailto:${profile.about.email}`} className={styles.printButton}>
              {profile.about.email}
            </a>
            <a href={profile.about.github} target="_blank" rel="noreferrer" className={styles.printButton}>
              GitHub
            </a>
            <Link to={`/resume/${profile.id}/print`} className={`${styles.printButton} u-hide-print`}>
              Print Version
            </Link>
          </div>
        </section>
      ) : null}

      <section id="about" className={`${styles.card} ${printMode ? "print-card" : ""}`}>
        <h2 className={styles.sectionTitle}>About</h2>
        <div className="o-stack">
          <p className={styles.meta}>{profile.about.description}</p>
          <div className="o-cluster">
            <span>{profile.about.email}</span>
            <span>{profile.about.phone}</span>
            <span>{profile.about.github}</span>
          </div>
        </div>
      </section>

      <section id="skills" className={`${styles.card} ${printMode ? "print-card" : ""}`}>
        <h2 className={styles.sectionTitle}>Skills</h2>
        <div className="o-grid" data-columns="2">
          {profile.skills.map((group) => (
            <article key={group.group} className={styles.skillGroup}>
              <h3>{group.group}</h3>
              {group.items.map((item) => (
                <div key={item.title} className="o-stack">
                  <strong>{item.title}</strong>
                  <TagList items={item.list} />
                  {item.description?.length ? (
                    <ul className={styles.nestedList}>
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

      <section id="projects" className={`${styles.card} ${printMode ? "print-card" : ""}`}>
        <h2 className={styles.sectionTitle}>Projects</h2>
        <div className={styles.gridList}>
          {profile.projects.map((project) => (
            <article key={project.title} className="o-stack">
              <div className="o-cluster">
                <h3>{project.title}</h3>
                <span className={styles.meta}>{project.time}</span>
              </div>
              <p className={styles.meta}>{project.summary}</p>
              <TagList items={project.tech.split(/\s*\+\s*|\s*,\s*/).map((item) => item.trim()).filter(Boolean)} />
              <ul className={styles.nestedList}>
                {project.contribution.map((contribution) => (
                  <li key={contribution}>{contribution}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section id="experience" className={`${styles.card} ${printMode ? "print-card" : ""}`}>
        <h2 className={styles.sectionTitle}>Experience</h2>
        <div className={styles.gridList}>
          {profile.experience.map((experience) => (
            <article key={`${experience.company}-${experience.time}`} className="o-stack">
              <div className="o-cluster">
                <h3>{experience.company}</h3>
                <span className={styles.meta}>{experience.time}</span>
              </div>
              <p className={styles.meta}>{experience.role}</p>
              <p className={styles.meta}>{experience.summary}</p>
              <ul className={styles.nestedList}>
                {experience.details.map((detail) => (
                  <li key={detail}>{detail}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section id="education" className={`${styles.card} ${printMode ? "print-card" : ""}`}>
        <h2 className={styles.sectionTitle}>Education</h2>
        <div className={styles.gridList}>
          {profile.education.map((education) => (
            <article key={`${education.school}-${education.time}`} className="o-stack">
              <div className="o-cluster">
                <h3>{education.school}</h3>
                <span className={styles.meta}>{education.time}</span>
              </div>
              <p className={styles.meta}>
                {education.major} · {education.degree}
              </p>
              <ul className={styles.nestedList}>
                {education.details.map((detail) => (
                  <li key={detail}>{detail}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section id="certificates" className={`${styles.card} ${printMode ? "print-card" : ""}`}>
        <h2 className={styles.sectionTitle}>Certificates</h2>
        {profile.certificates.length ? (
          <div className={styles.gridList}>
            {profile.certificates.map((certificate) => (
              <article key={certificate.name} className="o-stack">
                <h3>{certificate.name}</h3>
                <p className={styles.meta}>
                  {[certificate.org, certificate.time, certificate.id].filter(Boolean).join(" · ")}
                </p>
              </article>
            ))}
          </div>
        ) : (
          <p className={styles.meta}>No certificates listed for this profile.</p>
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
    <div className={`o-container ${styles.page}`}>
      <section className={styles.card}>
        <div className={styles.tabBar}>
          {resumeTabs.map((tab) => (
            <NavLink
              key={tab.id}
              to={`/resume/${tab.id}`}
              className={({ isActive }) => `${styles.tabLink} ${isActive ? styles.tabLinkActive : ""}`}
            >
              {tab.label}
            </NavLink>
          ))}
        </div>
      </section>

      <div className={`${styles.card} ${styles.anchorWrap} u-hide-print`}>
        <nav className={styles.anchorBar} aria-label="Resume sections">
          {resumeSectionNav.map((section) => (
            <a key={section.id} href={`#${section.id}`} className={styles.anchorLink}>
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
      <div className={`${styles.printControls} u-hide-print`}>
        <Link to={`/resume/${profile.id}`} className={styles.printButton}>
          Back to interactive view
        </Link>
      </div>

      <article className={`${styles.printLayout} print-page`}>
        <header className={`${styles.card} print-card`}>
          <h1>{profile.printTitle}</h1>
          <p className={styles.meta}>{profile.about.name}</p>
          <p className={styles.meta}>{profile.about.title}</p>
          <p className={styles.meta}>
            {profile.about.email} · {profile.about.phone} · {profile.about.github}
          </p>
        </header>

        <ResumeSections profileId={normalizedProfileId} printMode />
      </article>
    </div>
  );
}
