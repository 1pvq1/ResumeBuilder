import { listPortfolioProjects } from "../../content/portfolio";
import TagList from "../../shared/ui/TagList";
import "./patterns/portfolio-project.pattern.css";
import "./pages/portfolio.page.css";

export default function PortfolioPage() {
  const projects = listPortfolioProjects();

  return (
    <div className="o-container pg-portfolio">
      <section className="c-card p-portfolio-hero">
        <span className="p-portfolio-meta">Project Showcase</span>
        <h1>Portfolio</h1>
        <p className="p-portfolio-meta">
          A curated overview of engineering, platform, and security-oriented projects.
        </p>
      </section>

      {projects.map((project) => (
        <article key={project.slug} className="c-card p-portfolio-project">
          <div className="o-cluster">
            <h2>{project.title}</h2>
            <span className="p-portfolio-meta">{project.time}</span>
          </div>
          <p className="p-portfolio-meta">{project.subtitle}</p>
          <p className="p-portfolio-meta">{project.summary}</p>
          <TagList items={project.techStack} />

          <section className="o-stack">
            <h3>Main Contributions</h3>
            <ul className="p-portfolio-detail-list">
              {project.details.map((detail) => (
                <li key={detail}>{detail}</li>
              ))}
            </ul>
          </section>

          <section className="o-stack">
            <h3>Technical Challenges</h3>
            <ul className="p-portfolio-detail-list">
              {project.challengesSolved.map((challenge) => (
                <li key={challenge}>{challenge}</li>
              ))}
            </ul>
          </section>

          <div className="p-portfolio-links">
            {project.githubUrl ? (
              <a href={project.githubUrl} target="_blank" rel="noreferrer" className="c-button c-button--secondary">
                View Source
              </a>
            ) : null}
            {project.liveUrl ? (
              <a href={project.liveUrl} target="_blank" rel="noreferrer" className="c-button c-button--secondary">
                Open Project
              </a>
            ) : null}
          </div>
        </article>
      ))}
    </div>
  );
}
