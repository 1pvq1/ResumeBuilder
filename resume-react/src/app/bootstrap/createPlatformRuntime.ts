import { blogCategories, blogTemplates } from "@content/blog";
import { templateProjects } from "@content/portfolio";
import { templateShowcaseCollections, templateShowcaseStories } from "@content/showcase";
import { createBlogModule } from "@features/blog/application/BlogModule";
import { getBrowserBlogStorage } from "@features/blog/infrastructure/BlogStorage";
import { createPortfolioModule } from "@features/portfolio/application/PortfolioModule";
import { createShowcaseModule } from "@features/showcase/application/ShowcaseModule";

/** Owns long-lived feature services without coupling screens to their construction. */
export function createPlatformRuntime() {
  const blogModule = createBlogModule({
    seedPosts: [],
    categories: blogCategories,
    templates: blogTemplates,
    storage: getBrowserBlogStorage(),
  });
  const portfolioModule = createPortfolioModule({ templates: templateProjects });
  const showcaseModule = createShowcaseModule({
    templateCollections: templateShowcaseCollections,
    templateStories: templateShowcaseStories,
  });

  return { blogModule, portfolioModule, showcaseModule } as const;
}

export type PlatformRuntime = ReturnType<typeof createPlatformRuntime>;
