import type { BlogCategory, BlogPost, BlogPostFilter } from "../domain/blogPost";
import type { BlogPostRepository } from "../domain/blogPostRepository";
import { BlogMarkdownDocumentParser } from "../domain/blogMarkdownDocumentParser";

export class BlogQueryService {
  private readonly repository: BlogPostRepository;
  private readonly categories: readonly BlogCategory[];
  private readonly parser: BlogMarkdownDocumentParser;

  constructor(
    repository: BlogPostRepository,
    categories: readonly BlogCategory[],
    parser: BlogMarkdownDocumentParser,
  ) {
    this.repository = repository;
    this.categories = categories;
    this.parser = parser;
  }

  list(filter: BlogPostFilter = {}) {
    const query = filter.query?.trim().toLocaleLowerCase();
    const tag = filter.tag?.trim().toLocaleLowerCase();

    return this.repository.list()
      .map((record) => this.parser.toPost(record))
      .filter((post): post is BlogPost => post !== null)
      .filter((post) => !filter.categoryId || post.categoryId === filter.categoryId)
      .filter((post) => !tag || post.tags.some((currentTag) => currentTag.toLocaleLowerCase() === tag))
      .filter((post) => !query || this.matchesQuery(post, query))
      .sort((left, right) => right.date.localeCompare(left.date) || right.updatedAt.localeCompare(left.updatedAt));
  }

  findBySlug(slug: string | undefined) {
    const record = slug ? this.repository.findBySlug(slug) : null;
    return record ? this.parser.toPost(record) : null;
  }

  findById(id: string | undefined) {
    const record = id ? this.repository.findById(id) : null;
    return record ? this.parser.toPost(record) : null;
  }

  listFeatured(limit = 2) {
    return this.list().slice(0, limit);
  }

  listCategories() {
    return [...this.categories];
  }

  listTags() {
    const tags = new Map<string, string>();
    this.list().forEach((post) => post.tags.forEach((tag) => tags.set(tag.toLocaleLowerCase(), tag)));
    return [...tags.values()].sort((left, right) => left.localeCompare(right));
  }

  private matchesQuery(post: BlogPost, query: string) {
    return [post.title, post.summary, post.categoryId, ...post.tags]
      .some((value) => value.toLocaleLowerCase().includes(query));
  }
}
