import { useMemo } from "react";
import { BrowserRouter } from "react-router-dom";
import AppRoutes from "./routes";
import { AppPreferencesProvider } from "./preferences/AppPreferencesProvider";
import { blogCategories, blogTemplates } from "../content/blog";
import { templateProjects } from "../content/portfolio";
import { templateShowcaseCollections, templateShowcaseStories } from "../content/showcase";
import { createBlogModule } from "../features/blog/application/BlogModule";
import { getBrowserBlogStorage } from "../features/blog/infrastructure/BlogStorage";
import { BlogContentSourceProvider } from "./BlogContentSourceProvider";
import { PortfolioContentSourceProvider } from "./PortfolioContentSourceProvider";
import { ShowcaseContentSourceProvider } from "./ShowcaseContentSourceProvider";
import { createPortfolioModule } from "../features/portfolio/application/PortfolioModule";
import { createShowcaseModule } from "../features/showcase/application/ShowcaseModule";
import { PlatformWorkspaceProvider } from "./workspace/PlatformWorkspaceProvider";

export default function App() {
  const blogModule = useMemo(() => createBlogModule({
    seedPosts: [],
    categories: blogCategories,
    templates: blogTemplates,
    storage: getBrowserBlogStorage(),
  }), []);
  const portfolioModule = useMemo(() => createPortfolioModule({
    templates: templateProjects,
  }), []);
  const showcaseModule = useMemo(() => createShowcaseModule({
    templateCollections: templateShowcaseCollections,
    templateStories: templateShowcaseStories,
  }), []);

  return (
    <AppPreferencesProvider>
      <BlogContentSourceProvider module={blogModule}>
        <PortfolioContentSourceProvider module={portfolioModule}>
          <ShowcaseContentSourceProvider module={showcaseModule}>
            <BrowserRouter>
              <PlatformWorkspaceProvider blogModule={blogModule}>
                <AppRoutes blogModule={blogModule} />
              </PlatformWorkspaceProvider>
            </BrowserRouter>
          </ShowcaseContentSourceProvider>
        </PortfolioContentSourceProvider>
      </BlogContentSourceProvider>
    </AppPreferencesProvider>
  );
}
