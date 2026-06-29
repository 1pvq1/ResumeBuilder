import { Link } from "react-router-dom";
import { listPortfolioProjects } from "../../content/portfolio";
import TagList from "../../shared/ui/TagList";
import "./patterns/portfolio-project.pattern.css";
import "./pages/portfolio.page.css";

export default function PortfolioPage() {
  const projects = listPortfolioProjects();

  return (
    <div className="o-container pg-portfolio">
      <section className="c-card p-portfolio-hero">
        <span className="p-portfolio-meta">Project Library</span>
        <h1>Portfolio</h1>
        <p className="p-portfolio-meta">
          Canonical project records for engineering, platform, and security-oriented work across the platform.
        </p>
      </section>

      <div className="o-grid p-portfolio-project-grid" data-columns="2">
        {projects.map((project) => (
          <article key={project.slug} className="c-card p-portfolio-project">
            <div className="p-portfolio-visual">
              {project.heroImage ? <img src={project.heroImage} alt="" loading="lazy" /> : null}
            </div>
            <div className="o-stack">
              <div className="o-cluster">
                <h2>{project.title}</h2>
                <span className="p-portfolio-meta">{project.time}</span>
              </div>
              <p className="p-portfolio-meta">{project.subtitle}</p>
              <p className="p-portfolio-meta">{project.summary}</p>
              <TagList items={project.techStack} />
              <div className="p-portfolio-links">
                <Link to={`/portfolio/${project.slug}`} className="c-button c-button--primary">
                  View project
                </Link>
                {project.relatedPostSlugs?.[0] ? (
                  <Link to={`/blog/${project.relatedPostSlugs[0]}`} className="c-button c-button--secondary">
                    Related write-up
                  </Link>
                ) : null}
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
