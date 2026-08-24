import { Link } from "react-router-dom";
import { useAppPreferences } from "../../app/preferences/AppPreferencesProvider";
import { usePortfolioContentSource } from "@features/portfolio/presentation/providers/PortfolioContentSourceProvider";
import { useShowcaseContentSource } from "./presentation/providers/ShowcaseContentSourceProvider";
import { usePlatformWorkspace } from "../../app/workspace/PlatformWorkspaceProvider";
import TagList from "../../shared/ui/TagList";
import "./patterns/showcase-story.pattern.css";
import "./pages/showcase.page.css";

export default function ShowcasePage() {
  const { appMode, isEditModeAvailable } = useAppPreferences();
  const { findProjectBySlug, findTemplateProjectBySlug } = usePortfolioContentSource();
  const { showcaseDrafts, syncSuggestions } = usePlatformWorkspace();
  const { collections, featuredStories, state, error, templateCollections, featuredTemplateStories } = useShowcaseContentSource();
  const canPreviewTemplates = isEditModeAvailable && appMode === "edit";
  const showcaseSuggestions = syncSuggestions.filter((suggestion) => suggestion.targetModuleId === "showcase" && suggestion.status === "pending");
  const collectionsById = new Map(collections.map((collection) => [collection.id, collection]));
  const templateCollectionsById = new Map(templateCollections.map((collection) => [collection.id, collection]));

  if (state === "idle" && collections.length === 0 && !canPreviewTemplates) {
    return (
      <div className="o-container pg-showcase">
        <section className="c-card p-showcase-empty">
          <h1>Showcase is not published yet</h1>
          <p className="p-showcase-meta">This public view only shows officially published Showcase collections and stories.</p>
        </section>
      </div>
    );
  }

  return (
    <div className="o-container pg-showcase">
      <section className="c-card p-showcase-hero">
        <span className="p-showcase-meta">Narrative Work</span>
        <h1>Showcase</h1>
        <p className="p-showcase-hero__lead">
          Curated case-study narratives that connect project execution, technical reasoning, and the public shape of the work.
        </p>
      </section>

      <section className="p-showcase-section">
        <div className="p-showcase-section__header">
          <div className="o-stack p-showcase-section__heading">
            <span className="p-showcase-meta">Collections</span>
            <h2>Browse by narrative lens</h2>
          </div>
        </div>

        {collections.length === 0 ? (
          <section className="c-card p-showcase-empty">
            <h2>{state === "loading" ? "Loading official Showcase content…" : "No published collections are available."}</h2>
            <p className="p-showcase-meta">{error ?? "Official Showcase content has not been published or is currently unavailable."}</p>
          </section>
        ) : (
          <div className="o-grid p-showcase-collection-grid" data-columns="2">
            {collections.map((collection) => (
              <article key={collection.id} className="c-card p-showcase-collection-card">
                <div className="p-showcase-visual">
                  <img src={collection.coverImage} alt="" loading="lazy" />
                </div>
                <div className="o-stack">
                  <h3>{collection.title}</h3>
                  <p className="p-showcase-meta">{collection.summary}</p>
                  <div className="p-showcase-links">
                    <Link to={`/showcase/${collection.slug}`} className="c-button c-button--primary">
                      Open collection
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {canPreviewTemplates ? (
        <section className="p-showcase-section">
          <div className="p-showcase-section__header">
            <div className="o-stack p-showcase-section__heading">
              <span className="p-showcase-meta">Workspace Drafts</span>
              <h2>Case-study drafts from Resume content</h2>
            </div>
          </div>

          <div className="o-stack">
            {showcaseDrafts.map((draft) => (
              <article key={draft.id} className="c-card p-showcase-story p-showcase-story--template">
                <div className="p-showcase-story__grid">
                  <div className="o-stack">
                    <span className="p-showcase-meta">{draft.eyebrow}</span>
                    <h3>{draft.title}</h3>
                    <p className="p-showcase-story__hook">{draft.hook}</p>
                    <p className="p-showcase-meta">{draft.angle}</p>
                    <TagList items={draft.highlightPoints} />
                  </div>
                </div>
              </article>
            ))}
            {showcaseDrafts.length === 0 ? (
              <article className="c-card p-showcase-empty">
                <h3>No local Showcase drafts yet.</h3>
                <p className="p-showcase-meta">
                  {showcaseSuggestions.length
                    ? `${showcaseSuggestions.length} Resume-driven story suggestion${showcaseSuggestions.length === 1 ? "" : "s"} are waiting in the notification panel.`
                    : "Accept Resume-derived sync prompts to generate starter Showcase stories here."}
                </p>
              </article>
            ) : null}
          </div>
        </section>
      ) : null}

      {canPreviewTemplates ? (
        <section className="p-showcase-section">
          <div className="p-showcase-section__header">
            <div className="o-stack p-showcase-section__heading">
              <span className="p-showcase-meta">Edit Mode · Template Preview</span>
              <h2>Bundled template collections</h2>
            </div>
          </div>

          <div className="o-grid p-showcase-collection-grid" data-columns="2">
            {templateCollections.map((collection) => (
              <article key={collection.id} className="c-card p-showcase-collection-card p-showcase-collection-card--template">
                <div className="p-showcase-visual">
                  <img src={collection.coverImage} alt="" loading="lazy" />
                </div>
                <div className="o-stack">
                  <h3>{collection.title}</h3>
                  <p className="p-showcase-meta">{collection.summary}</p>
                  <div className="p-showcase-links">
                    <Link to={`/showcase/${collection.slug}`} className="c-button c-button--secondary">
                      Preview template
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      ) : null}

      <section className="p-showcase-section">
        <div className="p-showcase-section__header">
          <div className="o-stack p-showcase-section__heading">
            <span className="p-showcase-meta">Highlights</span>
            <h2>Selected case studies</h2>
          </div>
        </div>

        {featuredStories.length === 0 ? (
          <section className="c-card p-showcase-empty">
            <h3>{state === "loading" ? "Loading story highlights…" : "No published story highlights are available."}</h3>
            <p className="p-showcase-meta">{error ?? "Showcase story highlights will appear after an official source is published."}</p>
          </section>
        ) : (
          <div className="o-stack">
            {featuredStories.slice(0, 3).map((story) => {
              const project = findProjectBySlug(story.projectSlug);
              const collection = collectionsById.get(story.collectionId);

              if (!project || !collection) {
                return null;
              }

              return (
                <article key={story.id} className="c-card p-showcase-story">
                  <div className="p-showcase-story__grid">
                    <div className="p-showcase-visual p-showcase-visual--story">
                      <img src={story.coverImage} alt="" loading="lazy" />
                    </div>
                    <div className="o-stack">
                      <span className="p-showcase-meta">{story.eyebrow}</span>
                      <h3>{story.title}</h3>
                      <p className="p-showcase-story__hook">{story.hook}</p>
                      <p className="p-showcase-meta">{project.summary}</p>
                      <TagList items={project.techStack} />
                      <div className="p-showcase-links">
                        <Link to={`/showcase/${collection.slug}`} className="c-button c-button--primary">
                          {story.ctaLabel}
                        </Link>
                        <Link to={`/portfolio/${project.slug}`} className="c-button c-button--secondary">
                          View full project
                        </Link>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {canPreviewTemplates ? (
        <section className="p-showcase-section">
          <div className="p-showcase-section__header">
            <div className="o-stack p-showcase-section__heading">
              <span className="p-showcase-meta">Edit Mode · Template Preview</span>
              <h2>Bundled template stories</h2>
            </div>
          </div>

          <div className="o-stack">
            {featuredTemplateStories.slice(0, 3).map((story) => {
              const project = findTemplateProjectBySlug(story.projectSlug) ?? findProjectBySlug(story.projectSlug);
              const collection = templateCollectionsById.get(story.collectionId);

              if (!project || !collection) {
                return null;
              }

              return (
                <article key={story.id} className="c-card p-showcase-story p-showcase-story--template">
                  <div className="p-showcase-story__grid">
                    <div className="p-showcase-visual p-showcase-visual--story">
                      <img src={story.coverImage} alt="" loading="lazy" />
                    </div>
                    <div className="o-stack">
                      <span className="p-showcase-meta">{story.eyebrow}</span>
                      <h3>{story.title}</h3>
                      <p className="p-showcase-story__hook">{story.hook}</p>
                      <p className="p-showcase-meta">{project.summary}</p>
                      <TagList items={project.techStack} />
                      <div className="p-showcase-links">
                        <Link to={`/showcase/${collection.slug}`} className="c-button c-button--secondary">
                          Preview template collection
                        </Link>
                        <Link to={`/portfolio/${project.slug}`} className="c-button c-button--secondary">
                          Preview template project
                        </Link>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      ) : null}
    </div>
  );
}
