import type { BlogPostFilter, BlogViewMode } from "../../domain/blogPost";
import { BlogQueryService } from "../../application/BlogQueryService";

export interface BlogIndexState {
  filter: BlogPostFilter;
  viewMode: BlogViewMode;
  posts: ReturnType<BlogQueryService["list"]>;
  categories: ReturnType<BlogQueryService["listCategories"]>;
  tags: string[];
}

export class BlogIndexViewModel {
  private readonly queries: BlogQueryService;

  constructor(queries: BlogQueryService) {
    this.queries = queries;
  }

  getState(searchParams: URLSearchParams): BlogIndexState {
    const categories = this.queries.listCategories();
    const tags = this.queries.listTags();
    const requestedCategory = searchParams.get("category") || undefined;
    const requestedTag = searchParams.get("tag") || undefined;
    const categoryId = categories.some((category) => category.id === requestedCategory) ? requestedCategory : undefined;
    const tag = tags.find((current) => current.toLocaleLowerCase() === requestedTag?.toLocaleLowerCase());
    const query = searchParams.get("q") || undefined;
    const viewMode = readViewMode(searchParams.get("view"));
    const filter = { categoryId, tag, query };

    return {
      filter,
      viewMode,
      posts: this.queries.list(filter),
      categories,
      tags,
    };
  }

  updateSearchParams(searchParams: URLSearchParams, patch: Record<string, string | undefined>) {
    const next = new URLSearchParams(searchParams);
    Object.entries(patch).forEach(([key, value]) => {
      if (value) next.set(key, value);
      else next.delete(key);
    });
    return next;
  }
}

export function readViewMode(value: string | null): BlogViewMode {
  return value === "list" || value === "timeline" ? value : "grid";
}
