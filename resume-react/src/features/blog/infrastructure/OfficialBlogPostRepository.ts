import type { BlogPostId, BlogPostRecord } from "../domain/blogPost";

export class OfficialBlogPostRepository {
  private posts: BlogPostRecord[] = [];

  list() {
    return this.posts.map((post) => ({ ...post }));
  }

  replace(posts: readonly BlogPostRecord[]) {
    this.posts = posts.map((post) => ({ ...post, origin: "official" }));
  }

  clear() {
    this.posts = [];
  }

  findById(id: BlogPostId) {
    return this.posts.find((post) => post.id === id) ?? null;
  }

  findBySlug(slug: string) {
    return this.posts.find((post) => post.slug === slug) ?? null;
  }
}
