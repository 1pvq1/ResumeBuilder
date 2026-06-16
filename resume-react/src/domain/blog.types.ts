// src/domain/blog.types.ts

export interface IBlogPost {
  id: string;
  title: string;
  summary: string;
  content: string; // Markdown supported
  date: string;
  tags: string[];
  readingTime: string;
  coverImage?: string;
}
