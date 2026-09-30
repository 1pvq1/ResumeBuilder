import type { BlogPost, BlogPostRecord } from "../../features/blog/domain/blogPost";
import type { BlogMarkdownDocumentParser } from "../../features/blog/domain/blogMarkdownDocumentParser";

export function migrateLegacyBlog(payload: unknown, parser: BlogMarkdownDocumentParser) {
  if (!payload || typeof payload !== "object") return null;
  const source = payload as { version?: unknown; created?: unknown; overrides?: unknown; deletedIds?: unknown };
  if (source.version !== 1 || !Array.isArray(source.created) || !Array.isArray(source.overrides) || !Array.isArray(source.deletedIds)) return null;
  const convert = (value: unknown): BlogPostRecord | null => {
    if (!value || typeof value !== "object") return null;
    const post = value as Partial<BlogPost>;
    if (typeof post.id !== "string" || typeof post.slug !== "string" || typeof post.title !== "string" || typeof post.summary !== "string" || typeof post.date !== "string" || typeof post.categoryId !== "string" || !Array.isArray(post.tags) || typeof post.content !== "string" || typeof post.createdAt !== "string" || typeof post.updatedAt !== "string") return null;
    const markdown = parser.serialize({ title: post.title, summary: post.summary, date: post.date, categoryId: post.categoryId, tags: post.tags, coverImage: post.coverImage }, post.content);
    if (!parser.parse(markdown).document) return null;
    return { id: post.id, slug: post.slug, markdown, createdAt: post.createdAt, updatedAt: post.updatedAt, origin: "local" };
  };
  const created = source.created.map(convert).filter((post): post is BlogPostRecord => !!post);
  const overrides = source.overrides.map(convert).filter((post): post is BlogPostRecord => !!post);
  return { version: 2, created, overrides, deletedIds: source.deletedIds.filter((id): id is string => typeof id === "string") };
}
