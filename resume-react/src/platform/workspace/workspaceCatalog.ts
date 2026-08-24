import type { BlogPost } from "@features/blog/domain/blogPost";
import type { PortfolioProject, ShowcaseCollection, ShowcaseStory } from "@content/types";

export type WorkspaceContentState = "idle" | "loading" | "ready" | "error";

export interface WorkspaceCatalogSnapshot {
  blogPosts: readonly BlogPost[];
  blogState: WorkspaceContentState;
  portfolioProjects: readonly PortfolioProject[];
  portfolioState: WorkspaceContentState;
  showcaseCollections: readonly ShowcaseCollection[];
  showcaseStories: readonly ShowcaseStory[];
  showcaseState: WorkspaceContentState;
}

const EMPTY_CATALOG: WorkspaceCatalogSnapshot = {
  blogPosts: [],
  blogState: "idle",
  portfolioProjects: [],
  portfolioState: "idle",
  showcaseCollections: [],
  showcaseStories: [],
  showcaseState: "idle",
};

let snapshot = EMPTY_CATALOG;
const listeners = new Set<() => void>();

export function getWorkspaceCatalogSnapshot() {
  return snapshot;
}

export function subscribeWorkspaceCatalog(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function publishWorkspaceCatalog(patch: Partial<WorkspaceCatalogSnapshot>) {
  const next = { ...snapshot, ...patch };
  const changed = Object.keys(patch).some((key) => {
    const field = key as keyof WorkspaceCatalogSnapshot;
    return !Object.is(snapshot[field], next[field]);
  });
  if (!changed) return;

  snapshot = next;
  listeners.forEach((listener) => listener());
}
