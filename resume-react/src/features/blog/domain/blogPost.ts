export type BlogPostId = string;
export type BlogCategoryId = string;
export type BlogViewMode = "grid" | "list" | "timeline";

export interface BlogCategory {
  id: BlogCategoryId;
  label: string;
  description: string;
}

export interface BlogPost {
  id: BlogPostId;
  slug: string;
  title: string;
  summary: string;
  content: string;
  date: string;
  categoryId: BlogCategoryId;
  tags: string[];
  readingTime: string;
  createdAt: string;
  updatedAt: string;
  coverImage?: string;
}

export type BlogSeedPost = Omit<BlogPost, "createdAt" | "updatedAt">;

export interface BlogPostInput {
  title: string;
  summary: string;
  content: string;
  date: string;
  categoryId: BlogCategoryId;
  tags: string[];
  coverImage?: string;
}

export type BlogPostValidationErrors = Partial<Record<keyof BlogPostInput, string>>;

export interface BlogPostInputValidation {
  value: BlogPostInput | null;
  errors: BlogPostValidationErrors;
}

export interface BlogPostFilter {
  categoryId?: string;
  tag?: string;
  query?: string;
}
