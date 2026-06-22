import { useMemo } from "react";
import { BrowserRouter } from "react-router-dom";
import AppRoutes from "./routes";
import { AppPreferencesProvider } from "./preferences/AppPreferencesProvider";
import { blogCategories, seedBlogPosts } from "../content/blog";
import { createBlogModule } from "../features/blog/application/BlogModule";
import { getBrowserBlogStorage } from "../features/blog/infrastructure/BlogStorage";

export default function App() {
  const blogModule = useMemo(() => createBlogModule({
    seedPosts: seedBlogPosts,
    categories: blogCategories,
    storage: getBrowserBlogStorage(),
  }), []);

  return (
    <AppPreferencesProvider>
      <BrowserRouter>
        <AppRoutes blogModule={blogModule} />
      </BrowserRouter>
    </AppPreferencesProvider>
  );
}
