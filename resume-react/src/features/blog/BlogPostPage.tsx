import { Link, Navigate, useParams } from "react-router-dom";
import { getBlogPost } from "../../content/blog";
import MarkdownContent from "../../shared/ui/MarkdownContent";
import TagList from "../../shared/ui/TagList";
import "./patterns/blog-hero.pattern.css";
import "./patterns/blog-article.pattern.css";
import "./pages/blog.page.css";

export default function BlogPostPage() {
  const { slug } = useParams();
  const post = getBlogPost(slug);

  if (!post) {
    return <Navigate to="/blog" replace />;
  }

  return (
    <div className="o-container pg-blog">
      <Link to="/blog" className="p-blog-back-link">
        Back to Blog
      </Link>

      <article className="c-card p-blog-article">
        <span className="p-blog-meta">
          {post.date} · {post.readingTime}
        </span>
        <h1>{post.title}</h1>
        <p className="p-blog-meta">{post.summary}</p>
        <TagList items={post.tags} />
        <MarkdownContent content={post.content} />
      </article>
    </div>
  );
}
