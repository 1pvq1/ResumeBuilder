import type { BlogQueryService } from "../blog/application/BlogQueryService";
import HomePage from "./HomePage";

export default function HomeRoute({ blogQueries }: { blogQueries: BlogQueryService }) {
  return <HomePage featuredPosts={blogQueries.listFeatured()} />;
}
