import type { BlogCategory, BlogPost, BlogPostFilter } from "../domain/blogPost";
import type { BlogPostRepository } from "../domain/blogPostRepository";

export class BlogQueryService {
  private readonly repository: BlogPostRepository;
  private readonly categories: readonly BlogCategory[];

  constructor(
    repository: BlogPostRepository,
    categories: readonly BlogCategory[],
  ) {
    this.repository = repository;
    this.categories = categories;
  }

  list(filter: BlogPostFilter = {}) {
    const query = filter.query?.trim().toLocaleLowerCase();
    const tag = filter.tag?.trim().toLocaleLowerCase();

    return this.repository
      .list()
      .filter((post) => !filter.categoryId || post.categoryId === filter.categoryId)
      .filter((post) => !tag || post.tags.some((currentTag) => currentTag.toLocaleLowerCase() === tag))
      .filter((post) => !query || this.matchesQuery(post, query))
      .sort((left, right) => right.date.localeCompare(left.date) || right.updatedAt.localeCompare(left.updatedAt));
  }

  findBySlug(slug: string | undefined) {
    return slug ? this.repository.findBySlug(slug) : null;
  }

  findById(id: string | undefined) {
    return id ? this.repository.findById(id) : null;
  }

  listFeatured(limit = 2) {
    return this.list().slice(0, limit);
  }

  listCategories() {
    return [...this.categories];
  }

  listTags() {
    const tags = new Map<string, string>();
    this.repository.list().forEach((post) => post.tags.forEach((tag) => tags.set(tag.toLocaleLowerCase(), tag)));
    return [...tags.values()].sort((left, right) => left.localeCompare(right));
  }

  private matchesQuery(post: BlogPost, query: string) {
    return [post.title, post.summary, post.categoryId, ...post.tags]
      .some((value) => value.toLocaleLowerCase().includes(query));
  }
}
