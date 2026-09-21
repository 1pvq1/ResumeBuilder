import { blogModule } from "@features/blog/application/blogRuntime";
import { BlogContentSourceProvider } from "@features/blog/presentation/providers/BlogContentSourceProvider";
import { portfolioModule } from "@features/portfolio/application/portfolioRuntime";
import { PortfolioContentSourceProvider } from "@features/portfolio/presentation/providers/PortfolioContentSourceProvider";
import { showcaseModule } from "@features/showcase/application/showcaseRuntime";
import { ShowcaseContentSourceProvider } from "@features/showcase/presentation/providers/ShowcaseContentSourceProvider";
import { ContentSourcesControls } from "./ContentSourcesControls";

export function ContentSourcesSettings() {
  return (
    <BlogContentSourceProvider module={blogModule}>
      <PortfolioContentSourceProvider module={portfolioModule}>
        <ShowcaseContentSourceProvider module={showcaseModule}>
          <ContentSourcesControls />
        </ShowcaseContentSourceProvider>
      </PortfolioContentSourceProvider>
    </BlogContentSourceProvider>
  );
}
