import type { BlogCategory, BlogPost } from "../../domain/blogPost";
import BlogPostCard from "./BlogPostCard";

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
          <div className="p-blog-timeline__posts">
            {yearPosts.map((post) => (
              <BlogPostCard
                key={post.id}
                post={post}
                category={categories.find((category) => category.id === post.categoryId) ?? null}
                mode="list"
                onCategorySelect={onCategorySelect}
                onTagSelect={onTagSelect}
              />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
