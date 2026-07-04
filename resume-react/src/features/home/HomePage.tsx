import { Link } from "react-router-dom";
import { useAppPreferences } from "../../app/preferences/AppPreferencesProvider";
import { getHomePageData } from "../../content/site";
import type { PortfolioProject } from "../../content/types";
import TagList from "../../shared/ui/TagList";
import CyberpunkAvatarFrame from "../../shared/ui/CyberpunkAvatarFrame";
import type { BlogPost } from "../blog/domain/blogPost";
import { HomeEditControls } from "./HomeEditControls";
import { HomeHeroVisual } from "./HomeHeroVisual";
import { resolveHomeContent } from "./homeContent";
import { usePlatformWorkspace } from "../../app/workspace/PlatformWorkspaceProvider";
import { usePlatformIdentity } from "../../app/identity/usePlatformIdentity";
import "./patterns/home-hero.pattern.css";
import "./patterns/home-summary.pattern.css";
import "./pages/home.page.css";
import "./pages/home.cyberpunk.css";

export default function HomePage({
  featuredPosts,
  featuredProjects,
  portfolioState,
}: {
  featuredPosts: readonly BlogPost[];
  featuredProjects: readonly PortfolioProject[];
  portfolioState: "idle" | "loading" | "ready" | "error";
}) {
  const { siteProfile, resumeProfiles } = getHomePageData();
  const { appMode, home, isEditModeAvailable } = useAppPreferences();
  const { moduleReadiness, syncSuggestions } = usePlatformWorkspace();
  const { resolvedIdentity } = usePlatformIdentity();
  const content = resolveHomeContent(siteProfile, home.content);
  const canEditHome = isEditModeAvailable && appMode === "edit";
  const signalMetrics = [
    { label: "Resume Profiles", value: String(resumeProfiles.length).padStart(2, "0") },
    { label: "Featured Projects", value: String(featuredProjects.length).padStart(2, "0") },
    { label: "Recent Posts", value: String(featuredPosts.length).padStart(2, "0") },
    { label: "Active Prompts", value: String(syncSuggestions.filter((suggestion) => suggestion.status === "pending").length).padStart(2, "0") },
  ];

  return (
    <div
      className="o-container o-stack pg-home"
      data-home-layout={home.layoutPresetId}
      data-home-hero={home.heroPresetId}
      data-home-visual={home.visualPresetId}
      data-home-projects={home.projectDisplayId}
      data-home-writing={home.writingDisplayId}
    >
      {canEditHome ? (
        <HomeEditControls
          defaultIntroduction={siteProfile.introduction}
          defaultTagline={siteProfile.tagline}
        />
      ) : null}
      <section className="c-card c-card--hero p-home-hero">
        <div className="p-home-hero__grid">
          <aside className="p-home-hero__identity c-card c-card--soft">
            <CyberpunkAvatarFrame src={siteProfile.avatar} alt={resolvedIdentity.displayName} />
            <div className="o-stack">
              <span className="p-home-hero__eyebrow">Personal Platform</span>
              <p className="p-home-hero__call-sign">SYS_01 · {siteProfile.location}</p>
              <div className="p-home-hero__signal-list">
                <span>{siteProfile.email}</span>
                <span>{siteProfile.github.replace(/^https?:\/\//, "")}</span>
              </div>
            </div>
          </aside>

          <div className="p-home-hero__content o-stack">
            <p className="p-home-hero__kicker">{content.tagline}</p>
            <h1 className="p-home-hero__title">{resolvedIdentity.displayName}</h1>
            <p className="p-home-hero__lead">{content.introduction}</p>

            <div className="p-home-actions">
              <Link to="/resume" className="c-button c-button--primary">
                Explore Resume
              </Link>
              <Link to="/blog" className="c-button c-button--secondary">
                Read Blog
              </Link>
              <Link to="/portfolio" className="c-button c-button--secondary">
                View Portfolio
              </Link>
            </div>
          </div>

          <HomeHeroVisual visualPresetId={home.visualPresetId} />
        </div>

        <div className="p-home-hero__telemetry">
          {signalMetrics.map((metric) => (
            <div key={metric.label} className="p-home-hero__metric">
              <span className="p-home-hero__metric-value">{metric.value}</span>
              <span className="p-home-hero__metric-label">{metric.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="c-card p-home-section">
        <div className="p-home-section__header">
          <div className="o-stack p-home-section__heading">
            <span className="p-home-section__eyebrow">Selected Work</span>
            <h2>Featured Projects</h2>
          </div>
          <Link to="/portfolio" className="p-home-inline-link">
            View all projects
          </Link>
        </div>

        {featuredProjects.length === 0 ? (
          <section className="c-card c-card--soft p-home-project-card">
            <div className="o-stack">
              <h3 className="p-home-card__title">Featured projects are not published yet.</h3>
              <p className="p-home-meta">
                {portfolioState === "loading"
                  ? "Official Portfolio content is loading."
                  : "This public home view only surfaces officially published Portfolio projects."}
              </p>
            </div>
          </section>
        ) : (
          <div className="o-grid p-home-project-grid" data-columns="2">
            {featuredProjects.map((project) => (
              <article key={project.slug} className="c-card c-card--soft p-home-project-card">
                <div className="p-home-project-card__visual" aria-hidden="true" />
                <div className="o-stack">
                  <span className="p-home-meta">{project.time}</span>
                  <h3 className="p-home-card__title">{project.title}</h3>
                  <p className="p-home-project-card__subtitle">{project.subtitle}</p>
                  <p className="p-home-meta">{project.summary}</p>
                  <TagList items={project.techStack} />
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      <div className="o-grid pg-home__matrix" data-columns="2">
        <section className="c-card p-home-section">
          <div className="p-home-section__header">
            <div className="o-stack p-home-section__heading">
              <span className="p-home-section__eyebrow">Systems</span>
              <h2>Resume Profiles</h2>
            </div>
            <span className="u-text-muted">One section, multiple professional variants.</span>
          </div>

          <div className="o-grid p-home-profile-grid" data-columns="3">
            {resumeProfiles.map((profile) => (
              <article key={profile.id} className="c-card c-card--soft p-home-profile-card">
                <span className="p-home-profile-card__code">{profile.shortLabel}</span>
                <h3 className="p-home-card__title">{profile.label}</h3>
                <p className="p-home-meta">{profile.professionalFocus}</p>
                <p className="p-home-meta">Recommended theme: {profile.recommendedTheme}</p>
                <div className="p-home-actions">
                  <Link to={`/resume/${profile.id}`} className="c-button c-button--secondary">
                    Open Resume
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="c-card p-home-section">
          <div className="p-home-section__header">
            <div className="o-stack p-home-section__heading">
              <span className="p-home-section__eyebrow">Latest Writing</span>
              <h2>Recent Notes</h2>
            </div>
            <Link to="/blog" className="p-home-inline-link">
              See all posts
            </Link>
          </div>

          <div className="o-stack p-home-writing-list">
            {featuredPosts.map((post) => (
              <article key={post.slug} className="p-home-article-card">
                <span className="p-home-meta">
                  {post.date} · {post.readingTime}
                </span>
                <Link to={`/blog/${post.slug}`}>
                  <h3 className="p-home-card__title">{post.title}</h3>
                </Link>
                <p className="p-home-meta">{post.summary}</p>
                <TagList items={post.tags} />
              </article>
            ))}
          </div>
        </section>
      </div>

      <section className="c-card p-home-section">
        <div className="p-home-section__header">
          <div className="o-stack p-home-section__heading">
            <span className="p-home-section__eyebrow">Platform Readiness</span>
            <h2>What needs attention next</h2>
          </div>
          <span className="u-text-muted">Authoring and publishing states are tracked separately.</span>
        </div>

        <div className="o-grid p-home-profile-grid" data-columns="3">
          {moduleReadiness.map((entry) => (
            <article key={entry.moduleId} className="c-card c-card--soft p-home-profile-card">
              <span className="p-home-profile-card__code">{entry.label.slice(0, 3).toUpperCase()}</span>
              <h3 className="p-home-card__title">{entry.label}</h3>
              <p className="p-home-meta">Authoring: {entry.authoringReadiness}</p>
              <p className="p-home-meta">Publishing: {entry.publishingReadiness}</p>
              <p className="p-home-meta">
                {entry.issues[0]?.detail ?? "No active blockers. This module is in a healthy state."}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="c-card p-home-contact">
        <div className="p-home-section__header">
          <div className="o-stack p-home-section__heading">
            <span className="p-home-section__eyebrow">Contact</span>
            <h2>Open for collaboration</h2>
          </div>
          <a href={`mailto:${siteProfile.email}`} className="p-home-inline-link">
            Send email
          </a>
        </div>

        <div className="p-home-contact__grid">
          <div className="o-stack">
            <p className="p-home-contact__lead">{content.contactLead}</p>
            <div className="p-home-contact__links">
              {siteProfile.links.map((link) => (
                <a key={link.href} href={link.href} className="c-button c-button--secondary">
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          <div className="p-home-contact__details">
            <div className="p-home-contact__detail">
              <span className="p-home-contact__detail-label">Email</span>
              <span>{siteProfile.email}</span>
            </div>
            <div className="p-home-contact__detail">
              <span className="p-home-contact__detail-label">Location</span>
              <span>{siteProfile.location}</span>
            </div>
            <div className="p-home-contact__detail">
              <span className="p-home-contact__detail-label">Phone</span>
              <span>{siteProfile.phone}</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
