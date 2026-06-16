import { Link } from "react-router-dom";
import { getHomePageData } from "../../content/site";
import TagList from "../../shared/ui/TagList";
import styles from "./HomePage.module.css";

export default function HomePage() {
  const { siteProfile, resumeProfiles, featuredPosts, featuredProjects } = getHomePageData();

  return (
    <div className="o-container o-stack">
      <section className={styles.hero}>
        <div className={styles.heroHeader}>
          <img src={siteProfile.avatar} alt={siteProfile.name} className={styles.avatar} />
          <div className="o-stack">
            <span className={styles.eyebrow}>Personal Platform</span>
            <h1 className={styles.title}>{siteProfile.name}</h1>
            <p className={styles.lead}>{siteProfile.introduction}</p>
          </div>
        </div>

        <div className={styles.actions}>
          <Link to="/resume" className={styles.primaryButton}>
            Explore Resume
          </Link>
          <Link to="/blog" className={styles.secondaryButton}>
            Read Blog
          </Link>
          <Link to="/portfolio" className={styles.secondaryButton}>
            View Portfolio
          </Link>
        </div>
      </section>

      <section className="o-stack">
        <div className="o-cluster">
          <h2>Resume Profiles</h2>
          <span className="u-text-muted">One Resume section, multiple professional variants.</span>
        </div>
        <div className="o-grid" data-columns="3">
          {resumeProfiles.map((profile) => (
            <article key={profile.id} className={styles.panel}>
              <p className={styles.meta}>{profile.professionalFocus}</p>
              <h3 className={styles.cardTitle}>{profile.label}</h3>
              <p className={styles.meta}>Recommended theme: {profile.recommendedTheme}</p>
              <div className={styles.actions}>
                <Link to={`/resume/${profile.id}`} className={styles.secondaryButton}>
                  Open Resume
                </Link>
                <Link to={`/resume/${profile.id}/print`} className={styles.secondaryButton}>
                  Print View
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <div className="o-grid" data-columns="2">
        <section className={styles.panel}>
          <div className="o-cluster">
            <h2 className={styles.panelTitle}>Latest Writing</h2>
            <Link to="/blog" className="u-accent">
              See all
            </Link>
          </div>

          <div className="o-stack">
            {featuredPosts.map((post) => (
              <article key={post.slug} className="o-stack">
                <span className={styles.meta}>
                  {post.date} · {post.readingTime}
                </span>
                <Link to={`/blog/${post.slug}`}>
                  <h3 className={styles.cardTitle}>{post.title}</h3>
                </Link>
                <p className={styles.meta}>{post.summary}</p>
                <TagList items={post.tags} />
              </article>
            ))}
          </div>
        </section>

        <section className={styles.panel}>
          <div className="o-cluster">
            <h2 className={styles.panelTitle}>Featured Projects</h2>
            <Link to="/portfolio" className="u-accent">
              See all
            </Link>
          </div>

          <div className="o-stack">
            {featuredProjects.map((project) => (
              <article key={project.slug} className="o-stack">
                <span className={styles.meta}>{project.time}</span>
                <h3 className={styles.cardTitle}>{project.title}</h3>
                <p className={styles.meta}>{project.summary}</p>
                <TagList items={project.techStack} />
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
