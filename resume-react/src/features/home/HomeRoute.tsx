import { blogModule } from "../blog/application/blogRuntime";
import { BlogContentSourceProvider } from "../blog/presentation/providers/BlogContentSourceProvider";
import { portfolioModule } from "../portfolio/application/portfolioRuntime";
import { PortfolioContentSourceProvider } from "../portfolio/presentation/providers/PortfolioContentSourceProvider";
import { HomeScreen } from "./screens/HomeScreen";

export default function HomeRoute() {
  return (
    <BlogContentSourceProvider module={blogModule}>
      <PortfolioContentSourceProvider module={portfolioModule}>
        <HomeScreen />
      </PortfolioContentSourceProvider>
    </BlogContentSourceProvider>
  );
}
