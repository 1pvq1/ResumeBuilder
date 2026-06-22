import { Link } from "react-router-dom";
import type { BlogCategory, BlogPost } from "../../domain/blogPost";
import MarkdownContent from "../../../../shared/ui/MarkdownContent";
import "../../patterns/blog-hero.pattern.css";
import "../../patterns/blog-article.pattern.css";
import "../../pages/blog.page.css";

export default function BlogPostView({ post, category, canEdit }: { post: BlogPost; category: BlogCategory | null; canEdit: boolean }) {
  return (
    <div className="o-container pg-blog">
      <div className="p-blog-detail-actions">
        <Link to="/blog" className="p-blog-back-link">Back to Blog</Link>
        {canEdit ? <Link to={`/blog/manage/${post.id}/edit`} className="c-button c-button--secondary">Edit post</Link> : null}
      </div>
      <article className="c-card p-blog-article">
        <div className="p-blog-post-card__meta">
          <span className="p-blog-meta">{post.date} · {post.readingTime}</span>
          {category ? <Link className="c-tag" to={`/blog?category=${encodeURIComponent(category.id)}`}>{category.label}</Link> : null}
        </div>
        <h1>{post.title}</h1>
        <p className="p-blog-meta">{post.summary}</p>
        <div className="c-tag-list" aria-label={`Tags for ${post.title}`}>
          {post.tags.map((tag) => <Link key={tag} className="c-tag" to={`/blog?tag=${encodeURIComponent(tag)}`}>{tag}</Link>)}
        </div>
        <MarkdownContent content={post.content} />
      </article>
    </div>
  );
}
