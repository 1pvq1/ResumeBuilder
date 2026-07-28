import type { BlogQueryService } from "../blog/application/BlogQueryService";
import { useBlogContentSource } from "../blog/presentation/providers/BlogContentSourceProvider";
import { HomeScreen } from "./screens/HomeScreen";

export default function HomeRoute({ blogQueries }: { blogQueries: BlogQueryService }) {
  useBlogContentSource();
  return <HomeScreen blogQueries={blogQueries} />;
}
