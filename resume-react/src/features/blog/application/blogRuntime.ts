import { blogCategories, blogTemplates } from "@content/blog";
import { createBlogModule } from "./BlogModule";
import { getBrowserBlogStorage } from "../infrastructure/BlogStorage";

export const blogModule = createBlogModule({
  seedPosts: [],
  categories: blogCategories,
  templates: blogTemplates,
  storage: getBrowserBlogStorage(),
});
