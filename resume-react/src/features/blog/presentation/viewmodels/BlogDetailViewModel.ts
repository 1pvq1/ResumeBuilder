import { BlogQueryService } from "../../application/BlogQueryService";

export class BlogDetailViewModel {
  private readonly queries: BlogQueryService;

  constructor(queries: BlogQueryService) {
    this.queries = queries;
  }

  getState(slug: string | undefined) {
    const post = this.queries.findBySlug(slug);
    return {
      post,
      category: post ? this.queries.listCategories().find((category) => category.id === post.categoryId) ?? null : null,
    };
  }
}
