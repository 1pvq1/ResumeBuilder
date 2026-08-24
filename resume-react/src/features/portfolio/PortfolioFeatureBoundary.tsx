import { Outlet } from "react-router-dom";
import { portfolioModule } from "./application/portfolioRuntime";
import { PortfolioContentSourceProvider } from "./presentation/providers/PortfolioContentSourceProvider";

export default function PortfolioFeatureBoundary() {
  return (
    <PortfolioContentSourceProvider module={portfolioModule}>
      <Outlet />
    </PortfolioContentSourceProvider>
  );
}
