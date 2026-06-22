import type { BlogCategory, BlogSeedPost } from "../domain/blogPost";
import type { BlogClock, BlogIdGenerator, BlogSlugGenerator } from "../domain/blogPostRepository";
import { BlogPostPolicy } from "../domain/blogPostPolicy";
import { LocalStorageBlogPostRepository } from "../infrastructure/LocalStorageBlogPostRepository";
import type { BlogStorage } from "../infrastructure/BlogStorage";
import { BlogCommandService } from "./BlogCommandService";
import { BlogQueryService } from "./BlogQueryService";

export class BlogModule {
  readonly queries: BlogQueryService;
  readonly commands: BlogCommandService;

  constructor(
    queries: BlogQueryService,
    commands: BlogCommandService,
  ) {
    this.queries = queries;
    this.commands = commands;
  }
}

export function createBlogModule({
  seedPosts,
  categories,
  storage,
  clock = new SystemBlogClock(),
  idGenerator = new RandomBlogIdGenerator(),
  slugGenerator = new DefaultBlogSlugGenerator(),
}: {
  seedPosts: readonly BlogSeedPost[];
  categories: readonly BlogCategory[];
  storage?: BlogStorage;
  clock?: BlogClock;
  idGenerator?: BlogIdGenerator;
  slugGenerator?: BlogSlugGenerator;
}) {
  const repository = new LocalStorageBlogPostRepository(seedPosts, storage);
  const policy = new BlogPostPolicy(categories);
  return new BlogModule(
    new BlogQueryService(repository, categories),
    new BlogCommandService(repository, policy, clock, idGenerator, slugGenerator),
  );
}

class SystemBlogClock implements BlogClock {
  now() {
    return new Date().toISOString();
  }
}

class RandomBlogIdGenerator implements BlogIdGenerator {
  create() {
    if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") return crypto.randomUUID();
    return `blog-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
  }
}

class DefaultBlogSlugGenerator implements BlogSlugGenerator {
  create(title: string) {
    return title
      .toLocaleLowerCase()
      .normalize("NFKD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 80);
  }
}
