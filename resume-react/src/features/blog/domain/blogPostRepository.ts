import type { BlogPostId, BlogPostRecord } from "./blogPost";

export interface BlogPostRepository {
  list(): BlogPostRecord[];
  findById(id: BlogPostId): BlogPostRecord | null;
  findBySlug(slug: string): BlogPostRecord | null;
  save(post: BlogPostRecord): BlogPostRecord;
  delete(id: BlogPostId): boolean;
}

export interface BlogClock {
  now(): string;
}

export interface BlogIdGenerator {
  create(): BlogPostId;
}

export interface BlogSlugGenerator {
  create(title: string): string;
}
