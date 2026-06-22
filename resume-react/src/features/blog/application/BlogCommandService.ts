import type { BlogPost, BlogPostInput, BlogPostValidationErrors } from "../domain/blogPost";
import type { BlogClock, BlogIdGenerator, BlogPostRepository, BlogSlugGenerator } from "../domain/blogPostRepository";
import { BlogPostPolicy } from "../domain/blogPostPolicy";

export type BlogCommandResult =
  | { post: BlogPost; errors: null }
  | { post: null; errors: BlogPostValidationErrors };

export class BlogCommandService {
  private readonly repository: BlogPostRepository;
  private readonly policy: BlogPostPolicy;
  private readonly clock: BlogClock;
  private readonly idGenerator: BlogIdGenerator;
  private readonly slugGenerator: BlogSlugGenerator;

  constructor(
    repository: BlogPostRepository,
    policy: BlogPostPolicy,
    clock: BlogClock,
    idGenerator: BlogIdGenerator,
    slugGenerator: BlogSlugGenerator,
  ) {
    this.repository = repository;
    this.policy = policy;
    this.clock = clock;
    this.idGenerator = idGenerator;
    this.slugGenerator = slugGenerator;
  }

  create(input: BlogPostInput): BlogCommandResult {
    const validation = this.policy.validate(input);
    if (!validation.value) return { post: null, errors: validation.errors };

    const now = this.clock.now();
    const post: BlogPost = {
      ...validation.value,
      id: this.idGenerator.create(),
      slug: this.createUniqueSlug(validation.value.title),
      readingTime: this.policy.readingTime(validation.value.content),
      createdAt: now,
      updatedAt: now,
    };
    return { post: this.repository.save(post), errors: null };
  }

  update(id: string, input: BlogPostInput): BlogCommandResult {
    const current = this.repository.findById(id);
    if (!current) return { post: null, errors: { title: "The requested post no longer exists." } };

    const validation = this.policy.validate(input);
    if (!validation.value) return { post: null, errors: validation.errors };

    const updated: BlogPost = {
      ...current,
      ...validation.value,
      slug: current.slug,
      readingTime: this.policy.readingTime(validation.value.content),
      updatedAt: this.clock.now(),
    };
    return { post: this.repository.save(updated), errors: null };
  }

  delete(id: string) {
    return this.repository.delete(id);
  }

  private createUniqueSlug(title: string) {
    const base = this.slugGenerator.create(title) || "untitled-post";
    const existing = new Set(this.repository.list().map((post) => post.slug));
    if (!existing.has(base)) return base;

    let suffix = 2;
    while (existing.has(`${base}-${suffix}`)) suffix += 1;
    return `${base}-${suffix}`;
  }
}
