import { getPortfolioProject } from "../portfolio";
import type { ShowcaseCollection, ShowcaseStory } from "../types";

export const templateShowcaseCollections: ShowcaseCollection[] = [
  {
    origin: "template",
    id: "platform-systems",
    slug: "platform-systems",
    title: "Platform Systems",
    summary: "Cross-platform tooling and AI-assisted engineering workflows focused on speed, reliability, and developer clarity.",
    coverImage: "/assets/portfolio/analyzer-main.svg",
    storyIds: ["platform-analyzer", "platform-rag-reviewer"],
    featured: true,
  },
  {
    origin: "template",
    id: "security-operations",
    slug: "security-operations",
    title: "Security Operations",
    summary: "Security-oriented systems that connect asset intelligence, operator control, and automated workflow execution.",
    coverImage: "/assets/portfolio/sec-main.svg",
    storyIds: ["security-lateral-movement"],
    featured: true,
  },
];

export const templateShowcaseStories: ShowcaseStory[] = [
  {
    origin: "template",
    id: "platform-analyzer",
    collectionId: "platform-systems",
    projectSlug: "cross-platform-file-analyzer",
    title: "Cross-Platform Throughput Without a Split Product",
    eyebrow: "Case Study",
    hook: "A single product experience for Windows and Android, built around streaming file analysis instead of platform divergence.",
    coverImage: "/assets/portfolio/analyzer-main.svg",
    gallery: ["/assets/portfolio/analyzer-main.svg"],
    angle: "How platform reuse, async parsing, and rendering discipline combined into a tool that stayed fast on large binary workloads.",
    highlightPoints: [
      "Reused one UI architecture across desktop and mobile surfaces.",
      "Moved parsing to a non-blocking pipeline tuned for large-file workflows.",
      "Treated performance profiling as a product requirement, not a late optimization pass.",
    ],
    ctaLabel: "View project record",
    sortOrder: 1,
  },
  {
    origin: "template",
    id: "platform-rag-reviewer",
    collectionId: "platform-systems",
    projectSlug: "local-rag-code-reviewer",
    title: "Local AI Assistance With Clear Boundaries",
    eyebrow: "Case Study",
    hook: "A privacy-safe review assistant that pairs retrieval with strict prompt boundaries so findings stay grounded in the local codebase.",
    coverImage: "/assets/portfolio/rag-main.svg",
    gallery: ["/assets/portfolio/rag-main.svg"],
    angle: "How retrieval quality, latency control, and review UX mattered as much as the model itself.",
    highlightPoints: [
      "Balanced semantic retrieval and AST-aware chunking for better context quality.",
      "Optimized concurrency and index reuse to keep iteration fast.",
      "Presented fixes in a side-by-side review flow instead of raw model output.",
    ],
    ctaLabel: "Open case study",
    sortOrder: 2,
  },
  {
    origin: "template",
    id: "security-lateral-movement",
    collectionId: "security-operations",
    projectSlug: "intranet-lateral-movement-platform",
    title: "Operator-Centered Security Orchestration",
    eyebrow: "Case Study",
    hook: "A visual audit platform that turned scanning, exploitation orchestration, and topology recovery into one operator workflow.",
    coverImage: "/assets/portfolio/sec-main.svg",
    gallery: ["/assets/portfolio/sec-main.svg"],
    angle: "How scan speed, network safety, and real-time visibility were balanced in a system intended for active operations.",
    highlightPoints: [
      "Coordinated discovery, exploitation, and operator control in one surface.",
      "Reduced unsafe scan behavior through adaptive rate control.",
      "Reconstructed lateral-movement paths from live asset data instead of static reporting.",
    ],
    ctaLabel: "Explore security story",
    sortOrder: 1,
  },
];

export function listShowcaseCollections(): ShowcaseCollection[] {
  return templateShowcaseCollections;
}

export function listTemplateShowcaseCollections(): ShowcaseCollection[] {
  return templateShowcaseCollections;
}

export function listFeaturedTemplateShowcaseCollections(): ShowcaseCollection[] {
  return templateShowcaseCollections.filter((collection) => collection.featured);
}

export function getTemplateShowcaseCollection(slug?: string): ShowcaseCollection | null {
  if (!slug) {
    return null;
  }

  return templateShowcaseCollections.find((collection) => collection.slug === slug) ?? null;
}

export function listTemplateShowcaseStoriesForCollection(collectionIdOrSlug: string): ShowcaseStory[] {
  const collection = templateShowcaseCollections.find((item) => item.id === collectionIdOrSlug || item.slug === collectionIdOrSlug);

  if (!collection) {
    return [];
  }

  return templateShowcaseStories
    .filter((story) => story.collectionId === collection.id)
    .filter((story) => getPortfolioProject(story.projectSlug))
    .sort((left, right) => left.sortOrder - right.sortOrder);
}

export function listFeaturedTemplateShowcaseStories(): ShowcaseStory[] {
  return templateShowcaseCollections.flatMap((collection) => listTemplateShowcaseStoriesForCollection(collection.id));
}

// Template reference aliases retained temporarily for internal compatibility.
export const getShowcaseCollection = getTemplateShowcaseCollection;
export const listShowcaseStoriesForCollection = listTemplateShowcaseStoriesForCollection;
export const listFeaturedShowcaseCollections = listFeaturedTemplateShowcaseCollections;
export const listFeaturedShowcaseStories = listFeaturedTemplateShowcaseStories;
