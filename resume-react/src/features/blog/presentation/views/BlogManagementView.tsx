import { Link } from "react-router-dom";
import type { BlogCategory, BlogPost } from "../../domain/blogPost";
import "../../pages/blog.page.css";

export default function BlogManagementView({
  posts,
  categories,
  onDelete,
}: {
  posts: readonly BlogPost[];
  categories: readonly BlogCategory[];
  onDelete: (id: string) => void;
}) {
  return (
    <div className="o-container pg-blog">
      <section className="c-card p-blog-management-header">
        <div><span className="p-blog-meta">Author workspace</span><h1>Manage Blog</h1><p className="p-blog-meta">Create and revise browser-local Blog entries while Edit Mode is active.</p></div>
        <div className="p-blog-detail-actions"><Link to="/blog" className="c-button c-button--secondary">View Blog</Link><Link to="/blog/manage/new" className="c-button c-button--primary">New post</Link></div>
      </section>
      <div className="p-blog-management-list">
        {posts.map((post) => {
          const category = categories.find((current) => current.id === post.categoryId);
          return <article key={post.id} className="c-card p-blog-management-row">
            <div><span className="p-blog-meta">{post.date} · {category?.label ?? post.categoryId}</span><h2>{post.title}</h2><p className="p-blog-meta">{post.summary}</p></div>
            <div className="p-blog-detail-actions"><Link className="c-button c-button--secondary" to={`/blog/${post.slug}`}>View</Link>{post.origin === "local" ? <><Link className="c-button c-button--primary" to={`/blog/manage/${post.id}/edit`}>Edit</Link><button type="button" className="c-button c-button--ghost" onClick={() => onDelete(post.id)}>Delete</button></> : <span className="p-blog-meta">Official source</span>}</div>
          </article>;
        })}
      </div>
    </div>
  );
}
