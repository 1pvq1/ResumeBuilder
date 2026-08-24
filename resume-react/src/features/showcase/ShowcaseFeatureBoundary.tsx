import { Outlet } from "react-router-dom";
import { portfolioModule } from "@features/portfolio/application/portfolioRuntime";
import { PortfolioContentSourceProvider } from "@features/portfolio/presentation/providers/PortfolioContentSourceProvider";
import { showcaseModule } from "./application/showcaseRuntime";
import { ShowcaseContentSourceProvider } from "./presentation/providers/ShowcaseContentSourceProvider";

export default function ShowcaseFeatureBoundary() {
  return (
    <PortfolioContentSourceProvider module={portfolioModule}>
      <ShowcaseContentSourceProvider module={showcaseModule}>
        <Outlet />
      </ShowcaseContentSourceProvider>
    </PortfolioContentSourceProvider>
  );
}
