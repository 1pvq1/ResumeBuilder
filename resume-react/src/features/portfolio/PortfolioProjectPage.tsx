import { Link, useParams } from "react-router-dom";
import { getPortfolioProject } from "../../content/portfolio";
import TagList from "../../shared/ui/TagList";
import "./patterns/portfolio-project.pattern.css";
import "./pages/portfolio.page.css";

export default function PortfolioProjectPage() {
  const { slug } = useParams();
  const project = getPortfolioProject(slug);

  if (!project) {
    return (
      <div className="o-container pg-portfolio">
        <section className="c-card p-portfolio-empty">
          <h1>Project not found</h1>
          <p className="p-portfolio-meta">This project record is unavailable.</p>
          <div className="p-portfolio-links">
            <Link to="/portfolio" className="c-button c-button--primary">
              Back to Portfolio
            </Link>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="o-container pg-portfolio">
      <section className="c-card p-portfolio-hero">
        <span className="p-portfolio-meta">Project Detail</span>
        <div className="o-cluster">
          <h1>{project.title}</h1>
          <span className="p-portfolio-meta">{project.time}</span>
        </div>
        <p className="p-portfolio-meta">{project.subtitle}</p>
        <p className="p-portfolio-meta">{project.summary}</p>
        <TagList items={project.techStack} />
      </section>

      {project.heroImage ? (
        <section className="c-card p-portfolio-media-card">
          <div className="p-portfolio-visual p-portfolio-visual--hero">
            <img src={project.heroImage} alt="" loading="lazy" />
          </div>
        </section>
      ) : null}

      <section className="c-card p-portfolio-project">
        <section className="o-stack">
          <h2>Main Contributions</h2>
          <ul className="p-portfolio-detail-list">
            {project.details.map((detail) => (
              <li key={detail}>{detail}</li>
            ))}
          </ul>
        </section>

        <section className="o-stack">
          <h2>Technical Challenges</h2>
          <ul className="p-portfolio-detail-list">
            {project.challengesSolved.map((challenge) => (
              <li key={challenge}>{challenge}</li>
            ))}
          </ul>
        </section>

        {project.gallery?.length ? (
          <section className="o-stack">
            <h2>Artifacts</h2>
            <div className="p-portfolio-gallery">
              {project.gallery.map((image) => (
                <div key={image} className="p-portfolio-gallery__item">
                  <img src={image} alt="" loading="lazy" />
                </div>
              ))}
            </div>
          </section>
        ) : null}

        <div className="p-portfolio-links">
          <Link to="/portfolio" className="c-button c-button--secondary">
            Back to Portfolio
          </Link>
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
          {project.relatedPostSlugs?.[0] ? (
            <Link to={`/blog/${project.relatedPostSlugs[0]}`} className="c-button c-button--secondary">
              Read technical write-up
            </Link>
          ) : null}
          {project.recommendedResumeProfileIds?.[0] ? (
            <Link to={`/resume/${project.recommendedResumeProfileIds[0]}`} className="c-button c-button--secondary">
              See relevant resume
            </Link>
          ) : null}
        </div>
      </section>
    </div>
  );
}
