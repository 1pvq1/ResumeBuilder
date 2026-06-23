import { Link } from "react-router-dom";
import { useAppPreferences } from "../../../../app/preferences/AppPreferencesProvider";
import { resolveTimelineAppearance } from "../../../../app/preferences/timelineAppearance";
import CyberpunkTimeline from "../../../../shared/ui/CyberpunkTimeline";
import type { BlogCategory, BlogPost } from "../../domain/blogPost";

export default function BlogTimeline({
  posts,
  categories,
  onCategorySelect,
  onTagSelect,
}: {
  posts: readonly BlogPost[];
  categories: readonly BlogCategory[];
  onCategorySelect: (categoryId: string) => void;
  onTagSelect: (tag: string) => void;
}) {
  const { cyberpunk } = useAppPreferences();
  const appearance = resolveTimelineAppearance(cyberpunk, "blog");
  const years = new Map<string, BlogPost[]>();
  posts.forEach((post) => {
    const year = post.date.slice(0, 4);
    years.set(year, [...(years.get(year) ?? []), post]);
  });

  return (
    <div className="p-blog-timeline">
      {[...years.entries()].map(([year, yearPosts]) => (
        <section key={year} className="p-blog-timeline__group">
          <h2 className="p-blog-timeline__year">{year}</h2>
          <CyberpunkTimeline
            appearance={appearance}
            detailsMode={appearance.detailsMode}
            items={yearPosts.map((post) => {
              const category = categories.find((current) => current.id === post.categoryId);
              return {
                id: post.id,
                title: post.title,
                subtitle: category?.label ?? post.categoryId,
                meta: `${post.date} · ${post.readingTime}`,
                body: post.summary,
                footer: (
                  <div className="c-timeline__blog-footer">
                    <div className="c-tag-list" aria-label={`Tags for ${post.title}`}>
                      <button type="button" className="c-tag" onClick={() => onCategorySelect(post.categoryId)}>{category?.label ?? post.categoryId}</button>
                      {post.tags.map((tag) => <button key={tag} type="button" className="c-tag" onClick={() => onTagSelect(tag)}>{tag}</button>)}
                    </div>
                    <Link to={`/blog/${post.slug}`} className="c-timeline__article-link">Read article</Link>
                  </div>
                ),
              };
            })}
          />
        </section>
      ))}
    </div>
  );
}
