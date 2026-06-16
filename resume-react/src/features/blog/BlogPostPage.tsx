import { Link, Navigate, useParams } from "react-router-dom";
import { getBlogPost } from "../../content/blog";
import MarkdownContent from "../../shared/ui/MarkdownContent";
import TagList from "../../shared/ui/TagList";
import styles from "./BlogPage.module.css";

export default function BlogPostPage() {
  const { slug } = useParams();
  const post = getBlogPost(slug);

  if (!post) {
    return <Navigate to="/blog" replace />;
  }

  return (
    <div className={`o-container ${styles.page}`}>
      <Link to="/blog" className={styles.backLink}>
        Back to Blog
      </Link>

      <article className={styles.article}>
        <span className={styles.meta}>
          {post.date} · {post.readingTime}
        </span>
        <h1>{post.title}</h1>
        <p className={styles.meta}>{post.summary}</p>
        <TagList items={post.tags} />
        <MarkdownContent content={post.content} />
      </article>
    </div>
  );
}
