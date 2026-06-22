import type { BlogPost, BlogPostId, BlogSeedPost } from "../domain/blogPost";
import type { BlogPostRepository } from "../domain/blogPostRepository";
import type { BlogStorage } from "./BlogStorage";

interface StoredBlogPostsPayload {
  version: 1;
  created: BlogPost[];
  overrides: BlogPost[];
  deletedIds: BlogPostId[];
}

const STORAGE_KEY = "blog-posts:v1";

export class LocalStorageBlogPostRepository implements BlogPostRepository {
  private readonly seedById: Map<BlogPostId, BlogPost>;
  private readonly storage?: BlogStorage;

  constructor(seedPosts: readonly BlogSeedPost[], storage?: BlogStorage) {
    this.storage = storage;
    this.seedById = new Map(
      seedPosts.map((post) => [
        post.id,
        {
          ...post,
          tags: [...post.tags],
          createdAt: `${post.date}T00:00:00.000Z`,
          updatedAt: `${post.date}T00:00:00.000Z`,
        },
      ]),
    );
  }

  list() {
    const stored = this.read();
    const overrides = new Map(stored.overrides.map((post) => [post.id, post]));
    const deletedIds = new Set(stored.deletedIds);
    const seeded = [...this.seedById.values()].map((post) => overrides.get(post.id) ?? post);
    const created = stored.created.filter((post) => !this.seedById.has(post.id));

    return [...seeded, ...created]
      .filter((post) => !deletedIds.has(post.id))
      .map(clonePost);
  }

  findById(id: BlogPostId) {
    return this.list().find((post) => post.id === id) ?? null;
  }

  findBySlug(slug: string) {
    return this.list().find((post) => post.slug === slug) ?? null;
  }

  save(post: BlogPost) {
    const stored = this.read();
    const nextPost = clonePost(post);

    if (this.seedById.has(post.id)) {
      const overrides = stored.overrides.filter((current) => current.id !== post.id);
      this.write({ ...stored, overrides: [...overrides, nextPost], deletedIds: stored.deletedIds.filter((id) => id !== post.id) });
      return nextPost;
    }

    const created = stored.created.filter((current) => current.id !== post.id);
    this.write({ ...stored, created: [...created, nextPost], deletedIds: stored.deletedIds.filter((id) => id !== post.id) });
    return nextPost;
  }

  delete(id: BlogPostId) {
    if (!this.findById(id)) return false;
    const stored = this.read();

    if (this.seedById.has(id)) {
      this.write({
        ...stored,
        overrides: stored.overrides.filter((post) => post.id !== id),
        deletedIds: [...new Set([...stored.deletedIds, id])],
      });
      return true;
    }

    this.write({ ...stored, created: stored.created.filter((post) => post.id !== id) });
    return true;
  }

  private read(): StoredBlogPostsPayload {
    const raw = this.storage?.getItem(STORAGE_KEY);
    if (!raw) return emptyPayload();

    try {
      const parsed = JSON.parse(raw) as Partial<StoredBlogPostsPayload>;
      if (parsed.version !== 1 || !Array.isArray(parsed.created) || !Array.isArray(parsed.overrides) || !Array.isArray(parsed.deletedIds)) {
        return emptyPayload();
      }

      return {
        version: 1,
        created: parsed.created.filter(isBlogPost).map(clonePost),
        overrides: parsed.overrides.filter(isBlogPost).map(clonePost),
        deletedIds: parsed.deletedIds.filter((id): id is string => typeof id === "string"),
      };
    } catch {
      return emptyPayload();
    }
  }

  private write(payload: StoredBlogPostsPayload) {
    this.storage?.setItem(STORAGE_KEY, JSON.stringify(payload));
  }
}

function emptyPayload(): StoredBlogPostsPayload {
  return { version: 1, created: [], overrides: [], deletedIds: [] };
}

function clonePost(post: BlogPost): BlogPost {
  return { ...post, tags: [...post.tags] };
}

function isBlogPost(value: unknown): value is BlogPost {
  if (!value || typeof value !== "object") return false;
  const post = value as Partial<BlogPost>;
  return typeof post.id === "string"
    && typeof post.slug === "string"
    && typeof post.title === "string"
    && typeof post.summary === "string"
    && typeof post.content === "string"
    && typeof post.date === "string"
    && typeof post.categoryId === "string"
    && Array.isArray(post.tags)
    && post.tags.every((tag) => typeof tag === "string")
    && typeof post.readingTime === "string"
    && typeof post.createdAt === "string"
    && typeof post.updatedAt === "string";
}
