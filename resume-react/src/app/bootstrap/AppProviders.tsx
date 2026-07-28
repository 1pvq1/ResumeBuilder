import type { ReactNode } from "react";
import { AppPreferencesProvider } from "@app/preferences/AppPreferencesProvider";
import { PlatformWorkspaceProvider } from "@app/workspace/PlatformWorkspaceProvider";
import { BlogContentSourceProvider } from "@features/blog/presentation/providers/BlogContentSourceProvider";
import { PortfolioContentSourceProvider } from "@features/portfolio/presentation/providers/PortfolioContentSourceProvider";
import { ShowcaseContentSourceProvider } from "@features/showcase/presentation/providers/ShowcaseContentSourceProvider";
import type { PlatformRuntime } from "./createPlatformRuntime";

export function AppProviders({ children, runtime }: { children: ReactNode; runtime: PlatformRuntime }) {
  return (
    <AppPreferencesProvider>
      <BlogContentSourceProvider module={runtime.blogModule}>
        <PortfolioContentSourceProvider module={runtime.portfolioModule}>
          <ShowcaseContentSourceProvider module={runtime.showcaseModule}>
            <PlatformWorkspaceProvider blogModule={runtime.blogModule}>
              {children}
            </PlatformWorkspaceProvider>
          </ShowcaseContentSourceProvider>
        </PortfolioContentSourceProvider>
      </BlogContentSourceProvider>
    </AppPreferencesProvider>
  );
}
