import { Link } from "react-router-dom";
import type { BlogCategory, BlogPost, BlogViewMode } from "../../domain/blogPost";

export default function BlogPostCard({
  post,
  category,
  mode,
  onCategorySelect,
  onTagSelect,
}: {
  post: BlogPost;
  category: BlogCategory | null;
  mode: Exclude<BlogViewMode, "timeline">;
  onCategorySelect: (categoryId: string) => void;
  onTagSelect: (tag: string) => void;
}) {
  return (
    <article className={`c-card p-blog-post-card p-blog-post-card--${mode}`}>
      <div className="p-blog-post-card__meta">
        <span>{post.date} · {post.readingTime}</span>
        {category ? <button type="button" className="c-tag" onClick={() => onCategorySelect(category.id)}>{category.label}</button> : null}
      </div>
      <Link to={`/blog/${post.slug}`}><h2 className="p-blog-title">{post.title}</h2></Link>
      <p className="p-blog-meta">{post.summary}</p>
      <div className="c-tag-list" aria-label={`Tags for ${post.title}`}>
        {post.tags.map((tag) => <button key={tag} type="button" className="c-tag" onClick={() => onTagSelect(tag)}>{tag}</button>)}
      </div>
    </article>
  );
}
