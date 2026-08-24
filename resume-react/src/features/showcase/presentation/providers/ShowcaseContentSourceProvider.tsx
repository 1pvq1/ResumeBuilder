/* eslint-disable react-refresh/only-export-components */
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import type { ShowcaseCollection, ShowcaseStory } from "@domain/showcase/model";
import type { ShowcaseModule } from "../../application/ShowcaseModule";
import { usePreferenceSelector } from "@platform/preferences/AppPreferencesProvider";
import { usePortfolioContentSource } from "@features/portfolio/presentation/providers/PortfolioContentSourceProvider";
import { publishWorkspaceCatalog } from "@platform/workspace/workspaceCatalog";

export type ShowcaseContentSourceState = "idle" | "loading" | "ready" | "error";

interface ShowcaseContentSourceContextValue {
  state: ShowcaseContentSourceState;
  error: string | null;
  manifestUrl: string | null;
  collections: readonly ShowcaseCollection[];
  stories: readonly ShowcaseStory[];
  featuredCollections: readonly ShowcaseCollection[];
  featuredStories: readonly ShowcaseStory[];
  templateCollections: readonly ShowcaseCollection[];
  featuredTemplateCollections: readonly ShowcaseCollection[];
  featuredTemplateStories: readonly ShowcaseStory[];
  findCollectionBySlug: (slug?: string) => ShowcaseCollection | null;
  findTemplateCollectionBySlug: (slug?: string) => ShowcaseCollection | null;
  listStoriesForCollection: (collectionIdOrSlug: string) => readonly ShowcaseStory[];
  listTemplateStoriesForCollection: (collectionIdOrSlug: string) => readonly ShowcaseStory[];
  reload: () => Promise<void>;
}

const ShowcaseContentSourceContext = createContext<ShowcaseContentSourceContextValue | undefined>(undefined);

export function ShowcaseContentSourceProvider({
  module,
  children,
}: {
  module: ShowcaseModule;
  children: ReactNode;
}) {
  const showcaseContentManifestPath = usePreferenceSelector((preferences) => preferences.showcaseContentManifestPath);
  const { projects: officialPortfolioProjects, state: portfolioState } = usePortfolioContentSource();
  const [state, setState] = useState<ShowcaseContentSourceState>(showcaseContentManifestPath ? "loading" : "idle");
  const [error, setError] = useState<string | null>(null);
  const [manifestUrl, setManifestUrl] = useState<string | null>(null);

  const reload = useCallback(async () => {
    if (!showcaseContentManifestPath.trim()) {
      await module.loadOfficialContent("", officialPortfolioProjects);
      setState("idle");
      setError(null);
      setManifestUrl(null);
      return;
    }

    if (portfolioState === "loading") {
      setState("loading");
      setError(null);
      return;
    }

    setState("loading");
    setError(null);
    const result = await module.loadOfficialContent(showcaseContentManifestPath, officialPortfolioProjects);
    setState(result.error ? "error" : "ready");
    setError(result.error);
    setManifestUrl(result.manifestUrl);
  }, [module, officialPortfolioProjects, portfolioState, showcaseContentManifestPath]);

  useEffect(() => {
    void Promise.resolve().then(reload);
  }, [reload]);

  const collections = useMemo(() => {
    void manifestUrl;
    void state;
    return module.queries.listCollections();
  }, [manifestUrl, module, state]);
  const stories = useMemo(
    () => collections.flatMap((collection) => module.queries.listStoriesForCollection(collection.id)),
    [collections, module.queries],
  );
  const featuredCollections = useMemo(() => {
    void manifestUrl;
    void state;
    return module.queries.listFeaturedCollections();
  }, [manifestUrl, module, state]);
  const featuredStories = useMemo(() => {
    void manifestUrl;
    void state;
    return module.queries.listFeaturedStories();
  }, [manifestUrl, module, state]);
  const templateCollections = module.templateCollections;
  const featuredTemplateCollections = useMemo(
    () => module.templateCollections.filter((collection) => collection.featured),
    [module.templateCollections],
  );
  const listTemplateStoriesForCollection = useCallback((collectionIdOrSlug: string) => {
    const collection = module.templateCollections.find((item) => item.id === collectionIdOrSlug || item.slug === collectionIdOrSlug);
    if (!collection) {
      return [];
    }
    return module.templateStories
      .filter((story) => story.collectionId === collection.id)
      .sort((left, right) => left.sortOrder - right.sortOrder);
  }, [module.templateCollections, module.templateStories]);
  const featuredTemplateStories = useMemo(
    () => featuredTemplateCollections.flatMap((collection) => listTemplateStoriesForCollection(collection.id)),
    [featuredTemplateCollections, listTemplateStoriesForCollection],
  );
  const value = useMemo(
    () => ({
      state,
      error,
      manifestUrl,
      collections,
      stories,
      featuredCollections,
      featuredStories,
      templateCollections,
      featuredTemplateCollections,
      featuredTemplateStories,
      findCollectionBySlug: (slug?: string) => module.queries.findCollectionBySlug(slug),
      findTemplateCollectionBySlug: (slug?: string) => module.templateCollections.find((collection) => collection.slug === slug) ?? null,
      listStoriesForCollection: (collectionIdOrSlug: string) => module.queries.listStoriesForCollection(collectionIdOrSlug),
      listTemplateStoriesForCollection,
      reload,
    }),
    [
      collections,
      error,
      featuredCollections,
      featuredStories,
      stories,
      featuredTemplateCollections,
      featuredTemplateStories,
      manifestUrl,
      module.queries,
      module.templateCollections,
      listTemplateStoriesForCollection,
      reload,
      state,
      templateCollections,
    ],
  );

  useEffect(() => {
    publishWorkspaceCatalog({
      showcaseCollections: collections,
      showcaseStories: stories,
      showcaseState: state,
    });
  }, [collections, state, stories]);

  return <ShowcaseContentSourceContext.Provider value={value}>{children}</ShowcaseContentSourceContext.Provider>;
}

export function useShowcaseContentSource() {
  const context = useContext(ShowcaseContentSourceContext);
  if (!context) {
    throw new Error("useShowcaseContentSource must be used inside ShowcaseContentSourceProvider.");
  }
  return context;
}
