import { Link } from "react-router-dom";
import type { BlogIndexState } from "../viewmodels/BlogIndexViewModel";
import type { BlogViewMode } from "../../domain/blogPost";
import type { BlogContentSourceState } from "../../../../app/BlogContentSourceProvider";
import BlogFilterBar from "../components/BlogFilterBar";
import BlogPostCard from "../components/BlogPostCard";
import BlogTimeline from "../components/BlogTimeline";
import BlogViewSwitcher from "../components/BlogViewSwitcher";
import "../../patterns/blog-hero.pattern.css";
import "../../patterns/blog-article.pattern.css";
import "../../pages/blog.page.css";

export default function BlogIndexView({
  state,
  canEdit,
  contentState,
  contentError,
  onFilterChange,
  onClearFilters,
  onViewModeChange,
}: {
  state: BlogIndexState;
  canEdit: boolean;
  contentState: BlogContentSourceState;
  contentError: string | null;
  onFilterChange: (patch: Record<string, string | undefined>) => void;
  onClearFilters: () => void;
  onViewModeChange: (mode: BlogViewMode) => void;
}) {
  const categoryFor = (categoryId: string) => state.categories.find((category) => category.id === categoryId) ?? null;
  const selectCategory = (categoryId: string) => onFilterChange({ category: categoryId, tag: undefined });
  const selectTag = (tag: string) => onFilterChange({ tag, category: undefined });
  const cardMode = state.viewMode === "timeline" ? "list" : state.viewMode;

  return (
    <div className="o-container pg-blog">
      <section className="c-card p-blog-hero">
        <div className="p-blog-hero__heading">
          <div>
            <span className="p-blog-meta">Writing</span>
            <h1>Blog</h1>
            <p className="p-blog-meta">Technical notes, architecture reflections, and project write-ups connected to the platform.</p>
          </div>
          {canEdit ? <Link to="/blog/manage" className="c-button c-button--primary">Manage posts</Link> : null}
        </div>
      </section>

      <BlogFilterBar filter={state.filter} categories={state.categories} tags={state.tags} onChange={onFilterChange} onClear={onClearFilters} />
      <div className="p-blog-index-toolbar">
        <span className="p-blog-meta">{state.posts.length} {state.posts.length === 1 ? "entry" : "entries"}</span>
        <BlogViewSwitcher value={state.viewMode} onChange={onViewModeChange} />
      </div>

      {state.posts.length === 0 ? (
        <section className="c-card p-blog-empty">
          <h2>{contentState === "loading" ? "Loading official Blog content…" : "No Blog entries are available."}</h2>
          <p className="p-blog-meta">{contentError ?? "Reference templates are available in Edit Mode; configure an official Markdown manifest to publish Blog content."}</p>
          <button type="button" className="c-button c-button--secondary" onClick={onClearFilters}>Clear filters</button>
        </section>
      ) : state.viewMode === "timeline" ? (
        <BlogTimeline posts={state.posts} categories={state.categories} onCategorySelect={selectCategory} onTagSelect={selectTag} />
      ) : (
        <div className={state.viewMode === "grid" ? "p-blog-post-grid" : "p-blog-post-list"}>
          {state.posts.map((post) => <BlogPostCard key={post.id} post={post} category={categoryFor(post.categoryId)} mode={cardMode} onCategorySelect={selectCategory} onTagSelect={selectTag} />)}
        </div>
      )}
    </div>
  );
}
