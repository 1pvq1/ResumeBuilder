import type { BlogQueryService } from "../blog/application/BlogQueryService";
import { useBlogContentSource } from "../../app/BlogContentSourceProvider";
import HomePage from "./HomePage";

export default function HomeRoute({ blogQueries }: { blogQueries: BlogQueryService }) {
  useBlogContentSource();
  return <HomePage featuredPosts={blogQueries.listFeatured()} />;
}
