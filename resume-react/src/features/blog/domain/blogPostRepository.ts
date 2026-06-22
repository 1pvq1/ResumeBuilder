import type { BlogPost, BlogPostId } from "./blogPost";

export interface BlogPostRepository {
  list(): BlogPost[];
  findById(id: BlogPostId): BlogPost | null;
  findBySlug(slug: string): BlogPost | null;
  save(post: BlogPost): BlogPost;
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
