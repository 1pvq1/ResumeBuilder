import { Link, useParams } from "react-router-dom";
import { useAppPreferences } from "../../app/preferences/AppPreferencesProvider";
import { usePortfolioContentSource } from "@features/portfolio/presentation/providers/PortfolioContentSourceProvider";
import { useShowcaseContentSource } from "./presentation/providers/ShowcaseContentSourceProvider";
import TagList from "../../shared/ui/TagList";
import "./patterns/showcase-story.pattern.css";
import "./pages/showcase.page.css";

export default function ShowcaseCollectionPage() {
  const { collectionSlug } = useParams();
  const { appMode, isEditModeAvailable } = useAppPreferences();
  const { findProjectBySlug, findTemplateProjectBySlug, state: portfolioState } = usePortfolioContentSource();
  const {
    findCollectionBySlug,
    findTemplateCollectionBySlug,
    listStoriesForCollection,
    listTemplateStoriesForCollection,
    state,
  } = useShowcaseContentSource();
  const canPreviewTemplates = isEditModeAvailable && appMode === "edit";
  const officialCollection = findCollectionBySlug(collectionSlug);
  const templateCollection = canPreviewTemplates ? findTemplateCollectionBySlug(collectionSlug) : null;
  const collection = officialCollection ?? templateCollection;
  const isTemplatePreview = !officialCollection && !!templateCollection;

  if (!collection) {
    return (
      <div className="o-container pg-showcase">
        <section className="c-card p-showcase-empty">
          <h1>{state === "loading" || portfolioState === "loading" ? "Loading showcase collection" : "Showcase collection not found"}</h1>
          <p className="p-showcase-meta">
            {state === "loading" || portfolioState === "loading"
              ? "Official Showcase content is still loading."
              : "This public route only resolves officially published Showcase collections."}
          </p>
          <div className="p-showcase-links">
            <Link to="/showcase" className="c-button c-button--primary">
              Back to Showcase
            </Link>
          </div>
        </section>
      </div>
    );
  }

  const stories = isTemplatePreview ? listTemplateStoriesForCollection(collection.slug) : listStoriesForCollection(collection.slug);

  return (
    <div className="o-container pg-showcase">
      {isTemplatePreview ? (
        <section className="c-card p-showcase-template-preview">
          <span className="p-showcase-meta">Edit Mode · Template Preview</span>
          <h2>This is a bundled reference collection.</h2>
          <p className="p-showcase-meta">
            You are previewing template content because no official Showcase collection is published for this slug.
          </p>
        </section>
      ) : null}

      <section className="c-card p-showcase-hero">
        <span className="p-showcase-meta">{isTemplatePreview ? "Template Collection" : "Collection"}</span>
        <h1>{collection.title}</h1>
        <p className="p-showcase-hero__lead">{collection.summary}</p>
      </section>

      {stories.length === 0 ? (
        <section className="c-card p-showcase-empty">
          <h2>No case studies are available.</h2>
          <p className="p-showcase-meta">The collection exists, but its linked project stories are not currently available.</p>
        </section>
      ) : (
        <div className="o-stack">
          {stories.map((story) => {
            const project = isTemplatePreview
              ? (findTemplateProjectBySlug(story.projectSlug) ?? findProjectBySlug(story.projectSlug))
              : findProjectBySlug(story.projectSlug);

            if (!project) {
              return null;
            }

            return (
              <article key={story.id} className="c-card p-showcase-story">
                <div className="p-showcase-story__grid">
                  <div className="o-stack">
                    <span className="p-showcase-meta">{story.eyebrow}</span>
                    <h2>{story.title}</h2>
                    <p className="p-showcase-story__hook">{story.hook}</p>
                    <p className="p-showcase-meta">{story.angle}</p>
                    <TagList items={project.techStack} />
                    <section className="o-stack">
                      <h3>Why it stands out</h3>
                      <ul className="p-showcase-list">
                        {story.highlightPoints.map((point) => (
                          <li key={point}>{point}</li>
                        ))}
                      </ul>
                    </section>
                    <section className="o-stack">
                      <h3>Technical contributions</h3>
                      <ul className="p-showcase-list">
                        {project.details.map((detail) => (
                          <li key={detail}>{detail}</li>
                        ))}
                      </ul>
                    </section>
                    <div className="p-showcase-links">
                      <Link to={`/portfolio/${project.slug}`} className="c-button c-button--primary">
                        View full project
                      </Link>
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
                  </div>
                  <div className="o-stack">
                    <div className="p-showcase-visual p-showcase-visual--story">
                      <img src={story.coverImage} alt="" loading="lazy" />
                    </div>
                    {story.gallery.length > 0 ? (
                      <div className="p-showcase-gallery">
                        {story.gallery.map((image) => (
                          <div key={image} className="p-showcase-gallery__item">
                            <img src={image} alt="" loading="lazy" />
                          </div>
                        ))}
                      </div>
                    ) : null}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
