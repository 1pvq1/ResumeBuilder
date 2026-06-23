import { useMemo } from "react";
import { BrowserRouter } from "react-router-dom";
import AppRoutes from "./routes";
import { AppPreferencesProvider } from "./preferences/AppPreferencesProvider";
import { blogCategories, blogTemplates } from "../content/blog";
import { createBlogModule } from "../features/blog/application/BlogModule";
import { getBrowserBlogStorage } from "../features/blog/infrastructure/BlogStorage";
import { BlogContentSourceProvider } from "./BlogContentSourceProvider";

export default function App() {
  const blogModule = useMemo(() => createBlogModule({
    seedPosts: [],
    categories: blogCategories,
    templates: blogTemplates,
    storage: getBrowserBlogStorage(),
  }), []);

  return (
    <AppPreferencesProvider>
      <BlogContentSourceProvider module={blogModule}>
        <BrowserRouter>
          <AppRoutes blogModule={blogModule} />
        </BrowserRouter>
      </BlogContentSourceProvider>
    </AppPreferencesProvider>
  );
}
