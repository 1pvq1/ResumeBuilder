import type { BlogPostId, BlogPostRecord } from "../domain/blogPost";
import type { BlogPostRepository } from "../domain/blogPostRepository";
import { OfficialBlogPostRepository } from "./OfficialBlogPostRepository";

export class CompositeBlogPostRepository implements BlogPostRepository {
  private readonly local: BlogPostRepository;
  private readonly official: OfficialBlogPostRepository;

  constructor(
    local: BlogPostRepository,
    official: OfficialBlogPostRepository,
  ) {
    this.local = local;
    this.official = official;
  }

  list() {
    const merged = new Map<string, BlogPostRecord>();
    this.official.list().forEach((post) => merged.set(post.id, post));
    this.local.list().forEach((post) => merged.set(post.id, post));
    return [...merged.values()].map((post) => ({ ...post }));
  }

  findById(id: BlogPostId) {
    return this.local.findById(id) ?? this.official.findById(id);
  }

  findBySlug(slug: string) {
    return this.local.findBySlug(slug) ?? this.official.findBySlug(slug);
  }

  save(post: BlogPostRecord) {
    return this.local.save({ ...post, origin: "local" });
  }

  delete(id: BlogPostId) {
    return this.local.delete(id);
  }
}
