import type { BlogPost, BlogPostInput, BlogPostValidationErrors, BlogPostRecord } from "../domain/blogPost";
import type { BlogClock, BlogIdGenerator, BlogPostRepository, BlogSlugGenerator } from "../domain/blogPostRepository";
import { BlogMarkdownDocumentParser } from "../domain/blogMarkdownDocumentParser";

export type BlogCommandResult =
  | { post: BlogPost; errors: null }
  | { post: null; errors: BlogPostValidationErrors };

export class BlogCommandService {
  private readonly repository: BlogPostRepository;
  private readonly parser: BlogMarkdownDocumentParser;
  private readonly clock: BlogClock;
  private readonly idGenerator: BlogIdGenerator;
  private readonly slugGenerator: BlogSlugGenerator;

  constructor(
    repository: BlogPostRepository,
    parser: BlogMarkdownDocumentParser,
    clock: BlogClock,
    idGenerator: BlogIdGenerator,
    slugGenerator: BlogSlugGenerator,
  ) {
    this.repository = repository;
    this.parser = parser;
    this.clock = clock;
    this.idGenerator = idGenerator;
    this.slugGenerator = slugGenerator;
  }

  create(input: BlogPostInput): BlogCommandResult {
    const parsed = this.parser.parse(input.markdown);
    if (!parsed.document) return { post: null, errors: { markdown: parsed.error ?? "Markdown is invalid." } };

    const now = this.clock.now();
    const record: BlogPostRecord = {
      id: this.idGenerator.create(),
      slug: this.createUniqueSlug(parsed.document.metadata.title),
      markdown: parsed.document.markdown,
      createdAt: now,
      updatedAt: now,
      origin: "local",
    };
    return this.toCommandResult(this.repository.save(record));
  }

  update(id: string, input: BlogPostInput): BlogCommandResult {
    const current = this.repository.findById(id);
    if (!current) return { post: null, errors: { markdown: "The requested post no longer exists." } };
    if (current.origin === "official") return { post: null, errors: { markdown: "Official source posts are read-only." } };

    const parsed = this.parser.parse(input.markdown);
    if (!parsed.document) return { post: null, errors: { markdown: parsed.error ?? "Markdown is invalid." } };

    const updated: BlogPostRecord = {
      ...current,
      slug: current.slug,
      markdown: parsed.document.markdown,
      updatedAt: this.clock.now(),
    };
    return this.toCommandResult(this.repository.save(updated));
  }

  delete(id: string) {
    const current = this.repository.findById(id);
    return current?.origin === "local" ? this.repository.delete(id) : false;
  }

  private createUniqueSlug(title: string) {
    const base = this.slugGenerator.create(title) || "untitled-post";
    const existing = new Set(this.repository.list().map((post) => post.slug));
    if (!existing.has(base)) return base;

    let suffix = 2;
    while (existing.has(`${base}-${suffix}`)) suffix += 1;
    return `${base}-${suffix}`;
  }

  private toCommandResult(record: BlogPostRecord): BlogCommandResult {
    const post = this.parser.toPost(record);
    return post
      ? { post, errors: null }
      : { post: null, errors: { markdown: "Saved Markdown could not be parsed." } };
  }
}
