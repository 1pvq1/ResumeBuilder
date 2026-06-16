import { listPortfolioProjects } from "../../content/portfolio";
import TagList from "../../shared/ui/TagList";
import styles from "./PortfolioPage.module.css";

export default function PortfolioPage() {
  const projects = listPortfolioProjects();

  return (
    <div className={`o-container ${styles.page}`}>
      <section className={styles.hero}>
        <span className={styles.meta}>Project Showcase</span>
        <h1>Portfolio</h1>
        <p className={styles.meta}>
          A curated overview of engineering, platform, and security-oriented projects.
        </p>
      </section>

      {projects.map((project) => (
        <article key={project.slug} className={styles.projectCard}>
          <div className="o-cluster">
            <h2>{project.title}</h2>
            <span className={styles.meta}>{project.time}</span>
          </div>
          <p className={styles.meta}>{project.subtitle}</p>
          <p className={styles.meta}>{project.summary}</p>
          <TagList items={project.techStack} />

          <section className="o-stack">
            <h3>Main Contributions</h3>
            <ul className={styles.detailList}>
              {project.details.map((detail) => (
                <li key={detail}>{detail}</li>
              ))}
            </ul>
          </section>

          <section className="o-stack">
            <h3>Technical Challenges</h3>
            <ul className={styles.detailList}>
              {project.challengesSolved.map((challenge) => (
                <li key={challenge}>{challenge}</li>
              ))}
            </ul>
          </section>

          <div className={styles.links}>
            {project.githubUrl ? (
              <a href={project.githubUrl} target="_blank" rel="noreferrer" className={styles.linkButton}>
                View Source
              </a>
            ) : null}
            {project.liveUrl ? (
              <a href={project.liveUrl} target="_blank" rel="noreferrer" className={styles.linkButton}>
                Open Project
              </a>
            ) : null}
          </div>
        </article>
      ))}
    </div>
  );
}
