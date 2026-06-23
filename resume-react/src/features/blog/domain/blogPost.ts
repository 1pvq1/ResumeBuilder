export type BlogPostId = string;
export type BlogCategoryId = string;
export type BlogViewMode = "grid" | "list" | "timeline";

export interface BlogCategory {
  id: BlogCategoryId;
  label: string;
  description: string;
}

export interface BlogPostMetadata {
  title: string;
  summary: string;
  date: string;
  categoryId: BlogCategoryId;
  tags: string[];
  coverImage?: string;
}

export interface BlogPostRecord {
  id: BlogPostId;
  slug: string;
  markdown: string;
  createdAt: string;
  updatedAt: string;
  origin: "local" | "official";
}

export interface BlogPost extends BlogPostRecord, BlogPostMetadata {
  content: string;
  readingTime: string;
}

export interface BlogSeedPost {
  id: BlogPostId;
  slug: string;
  markdown: string;
}

export interface BlogTemplate {
  id: string;
  label: string;
  description: string;
  markdown: string;
}

export interface BlogMarkdownDocument {
  markdown: string;
  metadata: BlogPostMetadata;
  content: string;
}

export interface BlogMarkdownParseResult {
  document: BlogMarkdownDocument | null;
  error: string | null;
}

export interface BlogPostInput {
  markdown: string;
}

export type BlogPostValidationErrors = { markdown?: string };
export type BlogPostMetadataValidationErrors = Partial<Record<keyof BlogPostMetadata, string>>;

export interface BlogPostMetadataValidation {
  value: BlogPostMetadata | null;
  errors: BlogPostMetadataValidationErrors;
}

export interface BlogPostFilter {
  categoryId?: string;
  tag?: string;
  query?: string;
}
