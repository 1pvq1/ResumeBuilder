import { Outlet } from "react-router-dom";
import { blogModule } from "../../application/blogRuntime";
import { BlogContentSourceProvider } from "../providers/BlogContentSourceProvider";

export default function BlogFeatureBoundary() {
  return (
    <BlogContentSourceProvider module={blogModule}>
      <Outlet />
    </BlogContentSourceProvider>
  );
}
