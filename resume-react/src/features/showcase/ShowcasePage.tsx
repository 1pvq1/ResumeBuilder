import { Link } from "react-router-dom";
import { listFeaturedShowcaseCollections, listFeaturedShowcaseStories } from "../../content/showcase";
import { getPortfolioProject } from "../../content/portfolio";
import TagList from "../../shared/ui/TagList";
import "./patterns/showcase-story.pattern.css";
import "./pages/showcase.page.css";

export default function ShowcasePage() {
  const collections = listFeaturedShowcaseCollections();
  const featuredStories = listFeaturedShowcaseStories().slice(0, 3);

  return (
    <div className="o-container pg-showcase">
      <section className="c-card p-showcase-hero">
        <span className="p-showcase-meta">Featured Work</span>
        <h1>Showcase</h1>
        <p className="p-showcase-hero__lead">
          Curated case-study collections that connect project execution, technical writing, and role-specific positioning.
        </p>
      </section>

      <section className="p-showcase-section">
        <div className="p-showcase-section__header">
          <div className="o-stack p-showcase-section__heading">
            <span className="p-showcase-meta">Collections</span>
            <h2>Browse by narrative lens</h2>
          </div>
        </div>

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
      </section>

      <section className="p-showcase-section">
        <div className="p-showcase-section__header">
          <div className="o-stack p-showcase-section__heading">
            <span className="p-showcase-meta">Highlights</span>
            <h2>Selected case studies</h2>
          </div>
        </div>

        <div className="o-stack">
          {featuredStories.map((story) => {
            const project = getPortfolioProject(story.projectSlug);

            if (!project) {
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
                      <Link to={`/showcase/${story.collectionId}`} className="c-button c-button--primary">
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
      </section>
    </div>
  );
}
