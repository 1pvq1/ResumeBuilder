import { Link } from "react-router-dom";
import { listBlogPosts } from "../../content/blog";
import TagList from "../../shared/ui/TagList";
import styles from "./BlogPage.module.css";

export default function BlogListPage() {
  const posts = listBlogPosts();

  return (
    <div className={`o-container ${styles.page}`}>
      <section className={styles.hero}>
        <span className={styles.meta}>Writing</span>
        <h1>Blog</h1>
        <p className={styles.meta}>
          Technical notes, architecture reflections, and project write-ups connected to the platform.
        </p>
      </section>

      {posts.map((post) => (
        <article key={post.slug} className={styles.postCard}>
          <span className={styles.meta}>
            {post.date} · {post.readingTime}
          </span>
          <Link to={`/blog/${post.slug}`}>
            <h2 className={styles.postTitle}>{post.title}</h2>
          </Link>
          <p className={styles.meta}>{post.summary}</p>
          <TagList items={post.tags} />
        </article>
      ))}
    </div>
  );
}
