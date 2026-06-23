import type { BlogSeedPost, BlogTemplate } from "../../features/blog/domain/blogPost";
import composeMultiplatformMarkdown from "./templates/compose-multiplatform-practices.md?raw";
import ragAiEngineeringMarkdown from "./templates/rag-ai-engineering.md?raw";
import pentestLateralMovementMarkdown from "./templates/pentest-lateral-movement.md?raw";

export const blogTemplates: readonly BlogTemplate[] = [
  {
    id: "compose-multiplatform-practices",
    label: "Compose Multiplatform Architecture",
    description: "Cross-platform architecture, MVVM, and modularization reference.",
    markdown: composeMultiplatformMarkdown,
  },
  {
    id: "rag-ai-engineering",
    label: "Production RAG Engineering",
    description: "LLM application, retrieval, and deployment reference.",
    markdown: ragAiEngineeringMarkdown,
  },
  {
    id: "pentest-lateral-movement",
    label: "Security Engineering Write-up",
    description: "Security testing and defensive recommendations reference.",
    markdown: pentestLateralMovementMarkdown,
  },
];

export const seedBlogPosts: readonly BlogSeedPost[] = blogTemplates.map((template) => ({
  id: template.id,
  slug: template.id,
  markdown: template.markdown,
}));
