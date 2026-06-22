import type { BlogCategory } from "../../features/blog/domain/blogPost";

export const blogCategories: readonly BlogCategory[] = [
  {
    id: "architecture",
    label: "Architecture",
    description: "Software architecture, modularity, and cross-platform engineering.",
  },
  {
    id: "ai-engineering",
    label: "AI Engineering",
    description: "LLM applications, retrieval systems, and production AI workflows.",
  },
  {
    id: "security",
    label: "Security",
    description: "Security engineering, testing practices, and defensive guidance.",
  },
];
