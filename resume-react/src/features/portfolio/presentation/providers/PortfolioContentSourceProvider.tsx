/* eslint-disable react-refresh/only-export-components */
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import type { PortfolioProject } from "@domain/portfolio/model";
import type { PortfolioModule } from "../../application/PortfolioModule";
import { publishWorkspaceCatalog } from "@platform/workspace/workspaceCatalog";
import { usePreferenceSelector } from "@platform/preferences/AppPreferencesProvider";

export type PortfolioContentSourceState = "idle" | "loading" | "ready" | "error";

interface PortfolioContentSourceContextValue {
  state: PortfolioContentSourceState;
  error: string | null;
  manifestUrl: string | null;
  projects: readonly PortfolioProject[];
  featuredProjects: readonly PortfolioProject[];
  templateProjects: readonly PortfolioProject[];
  featuredTemplateProjects: readonly PortfolioProject[];
  findProjectBySlug: (slug?: string) => PortfolioProject | null;
  findTemplateProjectBySlug: (slug?: string) => PortfolioProject | null;
  reload: () => Promise<void>;
}

const PortfolioContentSourceContext = createContext<PortfolioContentSourceContextValue | undefined>(undefined);

export function PortfolioContentSourceProvider({ module, children }: { module: PortfolioModule; children: ReactNode }) {
  const portfolioContentManifestPath = usePreferenceSelector((preferences) => preferences.portfolioContentManifestPath);
  const [state, setState] = useState<PortfolioContentSourceState>(portfolioContentManifestPath ? "loading" : "idle");
  const [error, setError] = useState<string | null>(null);
  const [manifestUrl, setManifestUrl] = useState<string | null>(null);

  const reload = useCallback(async () => {
    if (!portfolioContentManifestPath.trim()) {
      await module.loadOfficialContent("");
      setState("idle");
      setError(null);
      setManifestUrl(null);
      return;
    }

    setState("loading");
    setError(null);
    const result = await module.loadOfficialContent(portfolioContentManifestPath);
    setState(result.error ? "error" : "ready");
    setError(result.error);
    setManifestUrl(result.manifestUrl);
  }, [module, portfolioContentManifestPath]);

  useEffect(() => {
    void Promise.resolve().then(reload);
  }, [reload]);

  const projects = useMemo(() => {
    void manifestUrl;
    void state;
    return module.queries.list();
  }, [manifestUrl, module, state]);
  const featuredProjects = useMemo(() => {
    void manifestUrl;
    void state;
    return module.queries.listFeatured();
  }, [manifestUrl, module, state]);
  const templateProjects = module.templates;
  const featuredTemplateProjects = useMemo(() => module.templates.filter((project) => project.featured), [module.templates]);
  const value = useMemo(
    () => ({
      state,
      error,
      manifestUrl,
      projects,
      featuredProjects,
      templateProjects,
      featuredTemplateProjects,
      findProjectBySlug: (slug?: string) => module.queries.findBySlug(slug),
      findTemplateProjectBySlug: (slug?: string) => module.templates.find((project) => project.slug === slug) ?? null,
      reload,
    }),
    [error, featuredProjects, featuredTemplateProjects, manifestUrl, module.queries, module.templates, projects, reload, state, templateProjects],
  );

  useEffect(() => {
    publishWorkspaceCatalog({ portfolioProjects: projects, portfolioState: state });
  }, [projects, state]);

  return <PortfolioContentSourceContext.Provider value={value}>{children}</PortfolioContentSourceContext.Provider>;
}

export function usePortfolioContentSource() {
  const context = useContext(PortfolioContentSourceContext);
  if (!context) {
    throw new Error("usePortfolioContentSource must be used inside PortfolioContentSourceProvider.");
  }
  return context;
}
