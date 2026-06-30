/* eslint-disable react-refresh/only-export-components */
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import type { BlogModule } from "../features/blog/application/BlogModule";
import { useAppPreferences } from "./preferences/AppPreferencesProvider";

export type BlogContentSourceState = "idle" | "loading" | "ready" | "error";

interface BlogContentSourceContextValue {
  state: BlogContentSourceState;
  error: string | null;
  manifestUrl: string | null;
  reload: () => Promise<void>;
}

const BlogContentSourceContext = createContext<BlogContentSourceContextValue | undefined>(undefined);

export function BlogContentSourceProvider({ module, children }: { module: BlogModule; children: ReactNode }) {
  const { blogContentManifestPath } = useAppPreferences();
  const [state, setState] = useState<BlogContentSourceState>(blogContentManifestPath ? "loading" : "idle");
  const [error, setError] = useState<string | null>(null);
  const [manifestUrl, setManifestUrl] = useState<string | null>(null);

  const reload = useCallback(async () => {
    if (!blogContentManifestPath.trim()) {
      await module.loadOfficialContent("");
      setState("idle");
      setError(null);
      setManifestUrl(null);
      return;
    }

    setState("loading");
    setError(null);
    const result = await module.loadOfficialContent(blogContentManifestPath);
    setState(result.error ? "error" : "ready");
    setError(result.error);
    setManifestUrl(result.manifestUrl);
  }, [blogContentManifestPath, module]);

  useEffect(() => {
    void Promise.resolve().then(reload);
  }, [reload]);

  const value = useMemo(() => ({ state, error, manifestUrl, reload }), [error, manifestUrl, reload, state]);
  return <BlogContentSourceContext.Provider value={value}>{children}</BlogContentSourceContext.Provider>;
}

export function useBlogContentSource() {
  const context = useContext(BlogContentSourceContext);
  if (!context) throw new Error("useBlogContentSource must be used inside BlogContentSourceProvider.");
  return context;
}
