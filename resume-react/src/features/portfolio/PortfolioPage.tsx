import { Link } from "react-router-dom";
import { useAppPreferences } from "../../app/preferences/AppPreferencesProvider";
import { usePortfolioContentSource } from "./presentation/providers/PortfolioContentSourceProvider";
import { usePlatformWorkspace } from "../../app/workspace/PlatformWorkspaceProvider";
import TagList from "../../shared/ui/TagList";
import "./patterns/portfolio-project.pattern.css";
import "./pages/portfolio.page.css";

export default function PortfolioPage() {
  const { appMode, isEditModeAvailable } = useAppPreferences();
  const { error, projects, state, templateProjects } = usePortfolioContentSource();
  const { portfolioDrafts, syncSuggestions } = usePlatformWorkspace();
  const canPreviewTemplates = isEditModeAvailable && appMode === "edit";
  const portfolioSuggestions = syncSuggestions.filter((suggestion) => suggestion.targetModuleId === "portfolio" && suggestion.status === "pending");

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
        <span className="p-portfolio-meta">Selected Work</span>
        <h1>Portfolio</h1>
        <p className="p-portfolio-meta">
          Structured project records that give technical work a clearer public shape, from concise proof points to fuller engineering context.
        </p>
      </section>

      {projects.length === 0 ? (
        <section className="c-card p-portfolio-empty">
          <h2>{state === "loading" ? "Loading official Portfolio content…" : "No published projects are available."}</h2>
          <p className="p-portfolio-meta">{error ?? "Official Portfolio content has not been published or is currently unavailable."}</p>
        </section>
      ) : null}

      {canPreviewTemplates ? (
        <section className="c-card p-portfolio-template-preview">
          <div className="o-stack">
            <span className="p-portfolio-meta">Workspace Drafts</span>
            <h2>Resume-seeded project workspace</h2>
            <p className="p-portfolio-meta">
              Draft records remain local until you decide what should become part of the official public catalog.
            </p>
          </div>
          <div className="o-grid p-portfolio-project-grid" data-columns="2">
            {portfolioDrafts.map((draft) => (
              <article key={draft.id} className="c-card p-portfolio-project p-portfolio-project--template">
                <div className="o-stack">
                  <div className="o-cluster">
                    <h3>{draft.title}</h3>
                    <span className="p-portfolio-meta">{draft.time}</span>
                  </div>
                  <p className="p-portfolio-meta">{draft.subtitle}</p>
                  <p className="p-portfolio-meta">{draft.summary}</p>
                  <TagList items={draft.techStack} />
                </div>
              </article>
            ))}
            {portfolioDrafts.length === 0 ? (
              <article className="c-card p-portfolio-project p-portfolio-project--template">
                <div className="o-stack">
                  <h3>No local Portfolio drafts yet.</h3>
                  <p className="p-portfolio-meta">
                    {portfolioSuggestions.length
                      ? `${portfolioSuggestions.length} Resume-driven seed suggestion${portfolioSuggestions.length === 1 ? "" : "s"} are waiting in the notification panel.`
                      : "Accept Resume-derived sync prompts to generate starter project drafts here."}
                  </p>
                </div>
              </article>
            ) : null}
          </div>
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
