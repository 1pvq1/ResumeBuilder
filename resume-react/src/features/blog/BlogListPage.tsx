import { Link } from "react-router-dom";
import { listBlogPosts } from "../../content/blog";
import TagList from "../../shared/ui/TagList";
import "./patterns/blog-hero.pattern.css";
import "./patterns/blog-article.pattern.css";
import "./pages/blog.page.css";

export default function BlogListPage() {
  const posts = listBlogPosts();

  return (
    <div className="o-container pg-blog">
      <section className="c-card p-blog-hero">
        <span className="p-blog-meta">Writing</span>
        <h1>Blog</h1>
        <p className="p-blog-meta">
          Technical notes, architecture reflections, and project write-ups connected to the platform.
        </p>
      </section>

      {posts.map((post) => (
        <article key={post.slug} className="c-card p-blog-list-card">
          <span className="p-blog-meta">
            {post.date} · {post.readingTime}
          </span>
          <Link to={`/blog/${post.slug}`}>
            <h2 className="p-blog-title">{post.title}</h2>
          </Link>
          <p className="p-blog-meta">{post.summary}</p>
          <TagList items={post.tags} />
        </article>
      ))}
    </div>
  );
}
