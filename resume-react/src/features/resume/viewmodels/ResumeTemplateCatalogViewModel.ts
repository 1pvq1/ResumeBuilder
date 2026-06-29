import { listResumeCategories } from "../../../content/resumes";
import type {
  ResumeTemplateCategory,
  ResumeTemplateFilter,
  ResumeTemplateViewMode,
} from "../../../content/types";
import type { ResumeTemplateCardModel } from "../mappers/resumeTemplate.mapper";

export interface ResumeTemplateCatalogState {
  filter: ResumeTemplateFilter;
  viewMode: ResumeTemplateViewMode;
  templates: ResumeTemplateCardModel[];
  categories: ResumeTemplateCategory[];
  tags: string[];
}

export class ResumeTemplateCatalogViewModel {
  private readonly templates: ResumeTemplateCardModel[];
  private readonly categories: ResumeTemplateCategory[];
  private readonly tags: string[];

  constructor(templates: ResumeTemplateCardModel[]) {
    this.templates = templates;
    this.categories = listResumeCategories();
    this.tags = listResumeTemplateTags(templates);
  }

  getState(searchParams: URLSearchParams): ResumeTemplateCatalogState {
    const requestedCategory = searchParams.get("category") || undefined;
    const requestedTag = searchParams.get("tag") || undefined;
    const categoryId = this.categories.find((category) => category.id === requestedCategory)?.id;
    const tag = this.tags.find((current) => current.toLowerCase() === requestedTag?.toLowerCase());
    const query = normalizeQuery(searchParams.get("q"));
    const viewMode = readResumeTemplateViewMode(searchParams.get("view"));

    return {
      filter: {
        categoryId,
        tag,
        query,
      },
      viewMode,
      categories: this.categories,
      tags: this.tags,
      templates: this.templates.filter((template) => matchesTemplate(template, { categoryId, tag, query })),
    };
  }

  updateSearchParams(searchParams: URLSearchParams, patch: Record<string, string | undefined>) {
    const next = new URLSearchParams(searchParams);

    Object.entries(patch).forEach(([key, value]) => {
      if (value) {
        next.set(key, value);
      } else {
        next.delete(key);
      }
    });

    return next;
  }
}

export function readResumeTemplateViewMode(value: string | null): ResumeTemplateViewMode {
  return value === "list" ? "list" : "grid";
}

function listResumeTemplateTags(templates: ResumeTemplateCardModel[]) {
  return [...new Set(templates.flatMap((template) => template.tags))]
    .sort((left, right) => left.localeCompare(right));
}

function normalizeQuery(value: string | null) {
  const query = value?.trim();
  return query ? query : undefined;
}

function matchesTemplate(template: ResumeTemplateCardModel, filter: ResumeTemplateFilter) {
  if (filter.categoryId && template.categoryId !== filter.categoryId) {
    return false;
  }

  if (filter.tag && !template.tags.some((tag) => tag.toLowerCase() === filter.tag?.toLowerCase())) {
    return false;
  }

  if (!filter.query) {
    return true;
  }

  const query = filter.query.toLowerCase();
  const fields = [
    template.label,
    template.shortLabel,
    template.professionalFocus,
    template.categoryLabel,
    template.recommendedTheme,
    ...template.aliases,
    ...template.tags,
  ];

  return fields.some((field) => field.toLowerCase().includes(query));
}
