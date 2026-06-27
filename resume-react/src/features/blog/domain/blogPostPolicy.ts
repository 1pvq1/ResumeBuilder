import type { BlogCategory, BlogPostMetadata, BlogPostMetadataValidation } from "./blogPost";

export class BlogPostPolicy {
  private readonly categoryIds: Set<string>;

  constructor(categories: readonly BlogCategory[]) {
    this.categoryIds = new Set(categories.map((category) => category.id));
  }

  validateMetadata(input: BlogPostMetadata): BlogPostMetadataValidation {
    const value: BlogPostMetadata = {
      title: input.title.trim(),
      summary: input.summary.trim(),
      date: input.date.trim(),
      categoryId: input.categoryId.trim(),
      tags: this.normalizeTags(input.tags),
      ...(input.coverImage?.trim() ? { coverImage: input.coverImage.trim() } : {}),
    };
    const errors: BlogPostMetadataValidation["errors"] = {};

    if (!value.title) errors.title = "Title is required.";
    if (!value.summary) errors.summary = "Summary is required.";
    if (!this.isDate(value.date)) errors.date = "Use a valid YYYY-MM-DD date.";
    if (!this.isValidCategoryId(value.categoryId)) errors.categoryId = "Use a valid lowercase category id.";

    return {
      value: Object.keys(errors).length === 0 ? value : null,
      errors,
    };
  }

  readingTime(content: string) {
    const words = content.trim().match(/\S+/g)?.length ?? 0;
    return `${Math.max(1, Math.ceil(words / 200))} min read`;
  }

  private normalizeTags(tags: string[]) {
    const unique = new Map<string, string>();

    tags.forEach((tag) => {
      const normalized = tag.trim();
      const key = normalized.toLocaleLowerCase();
      if (normalized && !unique.has(key)) unique.set(key, normalized);
    });

    return [...unique.values()];
  }

  private isDate(value: string) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
    const parsed = new Date(`${value}T00:00:00.000Z`);
    return !Number.isNaN(parsed.valueOf()) && parsed.toISOString().slice(0, 10) === value;
  }

  private isValidCategoryId(value: string) {
    return this.categoryIds.has(value) || /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value);
  }
}
