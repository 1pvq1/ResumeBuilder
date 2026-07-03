import type { BlogPost, BlogPostId, BlogPostRecord, BlogSeedPost } from "../domain/blogPost";
import type { BlogPostRepository } from "../domain/blogPostRepository";
import { BlogMarkdownDocumentParser } from "../domain/blogMarkdownDocumentParser";
import type { BlogStorage } from "./BlogStorage";
import { dispatchWorkspaceStorageEvent } from "../../../app/workspace/storageEvents";

interface StoredBlogPostsPayloadV2 {
  version: 2;
  created: BlogPostRecord[];
  overrides: BlogPostRecord[];
  deletedIds: BlogPostId[];
}

interface StoredBlogPostsPayloadV1 {
  version: 1;
  created: BlogPost[];
  overrides: BlogPost[];
  deletedIds: BlogPostId[];
}

const STORAGE_KEY = "blog-posts:v2";
const LEGACY_STORAGE_KEY = "blog-posts:v1";

export class LocalStorageBlogPostRepository implements BlogPostRepository {
  private readonly seedById: Map<BlogPostId, BlogPostRecord>;
  private readonly storage?: BlogStorage;
  private readonly parser: BlogMarkdownDocumentParser;

  constructor(seedPosts: readonly BlogSeedPost[], parser: BlogMarkdownDocumentParser, storage?: BlogStorage) {
    this.storage = storage;
    this.parser = parser;
    this.seedById = new Map(
      seedPosts.flatMap((post) => {
        const parsed = this.parser.parse(post.markdown).document;
        if (!parsed) return [];
        const timestamp = `${parsed.metadata.date}T00:00:00.000Z`;
        return [[post.id, { ...post, markdown: parsed.markdown, createdAt: timestamp, updatedAt: timestamp, origin: "local" }] as const];
      }),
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
      .map(clonePostRecord);
  }

  findById(id: BlogPostId) {
    return this.list().find((post) => post.id === id) ?? null;
  }

  findBySlug(slug: string) {
    return this.list().find((post) => post.slug === slug) ?? null;
  }

  save(post: BlogPostRecord) {
    const stored = this.read();
    const nextPost = clonePostRecord(post);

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

  private read(): StoredBlogPostsPayloadV2 {
    const raw = this.storage?.getItem(STORAGE_KEY);
    const legacyRaw = raw ? null : this.storage?.getItem(LEGACY_STORAGE_KEY);
    if (!raw && !legacyRaw) return emptyPayload();

    try {
      const parsed = JSON.parse(raw ?? legacyRaw ?? "null") as Partial<StoredBlogPostsPayloadV2> | Partial<StoredBlogPostsPayloadV1>;
      if (!parsed || !Array.isArray(parsed.created) || !Array.isArray(parsed.overrides) || !Array.isArray(parsed.deletedIds)) {
        return emptyPayload();
      }

      if (parsed.version === 1) return this.migrateV1(parsed as StoredBlogPostsPayloadV1);
      if (parsed.version !== 2) return emptyPayload();

      return {
        version: 2,
        created: parsed.created.filter(isBlogPostRecord).map(normalizeLocalRecord),
        overrides: parsed.overrides.filter(isBlogPostRecord).map(normalizeLocalRecord),
        deletedIds: parsed.deletedIds.filter((id): id is string => typeof id === "string"),
      };
    } catch {
      return emptyPayload();
    }
  }

  private write(payload: StoredBlogPostsPayloadV2) {
    this.storage?.setItem(STORAGE_KEY, JSON.stringify(payload));
    dispatchWorkspaceStorageEvent("blog-posts");
  }

  private migrateV1(payload: StoredBlogPostsPayloadV1): StoredBlogPostsPayloadV2 {
    return {
      version: 2,
      created: payload.created.filter(isBlogPost).map((post) => this.toRecord(post)).filter((post): post is BlogPostRecord => post !== null),
      overrides: payload.overrides.filter(isBlogPost).map((post) => this.toRecord(post)).filter((post): post is BlogPostRecord => post !== null),
      deletedIds: payload.deletedIds.filter((id): id is string => typeof id === "string"),
    };
  }

  private toRecord(post: BlogPost): BlogPostRecord | null {
    const markdown = this.parser.serialize({
      title: post.title,
      summary: post.summary,
      date: post.date,
      categoryId: post.categoryId,
      tags: post.tags,
      coverImage: post.coverImage,
    }, post.content);
    return this.parser.parse(markdown).document
      ? { id: post.id, slug: post.slug, markdown, createdAt: post.createdAt, updatedAt: post.updatedAt, origin: "local" }
      : null;
  }
}

function emptyPayload(): StoredBlogPostsPayloadV2 {
  return { version: 2, created: [], overrides: [], deletedIds: [] };
}

function clonePostRecord(post: BlogPostRecord): BlogPostRecord {
  return { ...post };
}

function normalizeLocalRecord(post: BlogPostRecord): BlogPostRecord {
  return { ...post, origin: "local" };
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

function isBlogPostRecord(value: unknown): value is BlogPostRecord {
  if (!value || typeof value !== "object") return false;
  const post = value as Partial<BlogPostRecord>;
  return typeof post.id === "string"
    && typeof post.slug === "string"
    && typeof post.markdown === "string"
    && typeof post.createdAt === "string"
    && typeof post.updatedAt === "string";
}
