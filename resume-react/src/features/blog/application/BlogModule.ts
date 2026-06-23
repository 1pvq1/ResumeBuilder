import type { BlogCategory, BlogSeedPost, BlogTemplate } from "../domain/blogPost";
import type { BlogClock, BlogIdGenerator, BlogSlugGenerator } from "../domain/blogPostRepository";
import { BlogMarkdownDocumentParser } from "../domain/blogMarkdownDocumentParser";
import { BlogPostPolicy } from "../domain/blogPostPolicy";
import { LocalStorageBlogPostRepository } from "../infrastructure/LocalStorageBlogPostRepository";
import { CompositeBlogPostRepository } from "../infrastructure/CompositeBlogPostRepository";
import { BlogOfficialContentLoader, BrowserBlogFetchClient, type BlogFetchClient, type BlogOfficialContentLoadResult } from "../infrastructure/BlogOfficialContentLoader";
import { OfficialBlogPostRepository } from "../infrastructure/OfficialBlogPostRepository";
import type { BlogStorage } from "../infrastructure/BlogStorage";
import { BlogCommandService } from "./BlogCommandService";
import { BlogQueryService } from "./BlogQueryService";

export class BlogModule {
  readonly queries: BlogQueryService;
  readonly commands: BlogCommandService;
  readonly parser: BlogMarkdownDocumentParser;
  readonly templates: readonly BlogTemplate[];
  readonly clock: BlogClock;
  private readonly officialPosts: OfficialBlogPostRepository;
  private readonly officialLoader: BlogOfficialContentLoader;

  constructor(
    queries: BlogQueryService,
    commands: BlogCommandService,
    parser: BlogMarkdownDocumentParser,
    templates: readonly BlogTemplate[],
    clock: BlogClock,
    officialPosts: OfficialBlogPostRepository,
    officialLoader: BlogOfficialContentLoader,
  ) {
    this.queries = queries;
    this.commands = commands;
    this.parser = parser;
    this.templates = templates;
    this.clock = clock;
    this.officialPosts = officialPosts;
    this.officialLoader = officialLoader;
  }

  async loadOfficialContent(path: string): Promise<BlogOfficialContentLoadResult> {
    if (!path.trim()) {
      this.officialPosts.clear();
      return { posts: [], error: null, manifestUrl: null };
    }
    const result = await this.officialLoader.load(path);
    if (result.posts) this.officialPosts.replace(result.posts);
    return result;
  }
}

export function createBlogModule({
  seedPosts,
  categories,
  templates,
  storage,
  clock = new SystemBlogClock(),
  idGenerator = new RandomBlogIdGenerator(),
  slugGenerator = new DefaultBlogSlugGenerator(),
  fetchClient = new BrowserBlogFetchClient(),
}: {
  seedPosts: readonly BlogSeedPost[];
  categories: readonly BlogCategory[];
  templates: readonly BlogTemplate[];
  storage?: BlogStorage;
  clock?: BlogClock;
  idGenerator?: BlogIdGenerator;
  slugGenerator?: BlogSlugGenerator;
  fetchClient?: BlogFetchClient;
}) {
  const policy = new BlogPostPolicy(categories);
  const parser = new BlogMarkdownDocumentParser(policy);
  const localRepository = new LocalStorageBlogPostRepository(seedPosts, parser, storage);
  const officialPosts = new OfficialBlogPostRepository();
  const repository = new CompositeBlogPostRepository(localRepository, officialPosts);
  const officialLoader = new BlogOfficialContentLoader(fetchClient, parser, slugGenerator);
  return new BlogModule(
    new BlogQueryService(repository, categories, parser),
    new BlogCommandService(repository, parser, clock, idGenerator, slugGenerator),
    parser,
    templates,
    clock,
    officialPosts,
    officialLoader,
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
