import { Link } from "react-router-dom";
import { useAppPreferences } from "../../app/preferences/AppPreferencesProvider";
import { usePortfolioContentSource } from "../../app/PortfolioContentSourceProvider";
import TagList from "../../shared/ui/TagList";
import "./patterns/portfolio-project.pattern.css";
import "./pages/portfolio.page.css";

export default function PortfolioPage() {
  const { appMode, isEditModeAvailable } = useAppPreferences();
  const { error, projects, state, templateProjects } = usePortfolioContentSource();
  const canPreviewTemplates = isEditModeAvailable && appMode === "edit";

  if (state === "idle" && projects.length === 0 && !canPreviewTemplates) {
    return (
      <div className="o-container pg-portfolio">
        <section className="c-card p-portfolio-empty">
          <h1>Portfolio is not published yet</h1>
          <p className="p-portfolio-meta">This public view only shows officially published Portfolio content.</p>
        </section>
      </div>
    );
  }

  return (
    <div className="o-container pg-portfolio">
      <section className="c-card p-portfolio-hero">
        <span className="p-portfolio-meta">Project Library</span>
        <h1>Portfolio</h1>
        <p className="p-portfolio-meta">
          Canonical project records for engineering, platform, and security-oriented work across the platform.
        </p>
      </section>

      {projects.length === 0 ? (
        <section className="c-card p-portfolio-empty">
          <h2>{state === "loading" ? "Loading official Portfolio content…" : "No published projects are available."}</h2>
          <p className="p-portfolio-meta">{error ?? "Official Portfolio content has not been published or is currently unavailable."}</p>
        </section>
      ) : null}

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

      {canPreviewTemplates ? (
        <section className="c-card p-portfolio-template-preview">
          <div className="o-stack">
            <span className="p-portfolio-meta">Edit Mode · Template Preview</span>
            <h2>Bundled template projects</h2>
            <p className="p-portfolio-meta">
              These reference projects are available for internal preview only. They do not publish to the public Portfolio catalog.
            </p>
          </div>
          <div className="o-grid p-portfolio-project-grid" data-columns="2">
            {templateProjects.map((project) => (
              <article key={project.slug} className="c-card p-portfolio-project p-portfolio-project--template">
                <div className="p-portfolio-visual">
                  {project.heroImage ? <img src={project.heroImage} alt="" loading="lazy" /> : null}
                </div>
                <div className="o-stack">
                  <div className="o-cluster">
                    <h3>{project.title}</h3>
                    <span className="p-portfolio-meta">{project.time}</span>
                  </div>
                  <p className="p-portfolio-meta">{project.subtitle}</p>
                  <p className="p-portfolio-meta">{project.summary}</p>
                  <TagList items={project.techStack} />
                  <div className="p-portfolio-links">
                    <Link to={`/portfolio/${project.slug}`} className="c-button c-button--secondary">
                      Preview template
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}
