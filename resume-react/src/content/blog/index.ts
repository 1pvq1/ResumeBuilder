import { mockPosts as legacyPosts } from "../../data/blogs/mockPosts";
import type { BlogPostDocument, BlogPostMeta } from "../types";

const posts: BlogPostDocument[] = legacyPosts.map((post) => ({
  ...post,
  slug: post.id,
}));

export function listBlogPosts(): BlogPostMeta[] {
  return posts.map((post) => ({
    id: post.id,
    slug: post.slug,
    title: post.title,
    summary: post.summary,
    date: post.date,
    tags: post.tags,
    readingTime: post.readingTime,
    coverImage: post.coverImage,
  }));
}

export function getBlogPost(slug?: string): BlogPostDocument | null {
  if (!slug) {
    return null;
  }

  return posts.find((post) => post.slug === slug) ?? null;
}
