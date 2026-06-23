import { useMemo } from "react";
import { Navigate, useParams } from "react-router-dom";
import { useBlogContentSource } from "../../../../app/BlogContentSourceProvider";
import { useAppPreferences } from "../../../../app/preferences/AppPreferencesProvider";
import type { BlogModule } from "../../application/BlogModule";
import BlogPostView from "../views/BlogPostView";
import { BlogDetailViewModel } from "../viewmodels/BlogDetailViewModel";
import { canAccessBlogAuthoring } from "../viewmodels/blogAuthoringAccess";

export default function BlogPostRoute({ module }: { module: BlogModule }) {
  const { slug } = useParams();
  useBlogContentSource();
  const { appMode, isEditModeAvailable } = useAppPreferences();
  const viewModel = useMemo(() => new BlogDetailViewModel(module.queries), [module]);
  const state = viewModel.getState(slug);
  if (!state.post) return <Navigate to="/blog" replace />;

  return <BlogPostView post={state.post} category={state.category} canEdit={canAccessBlogAuthoring(appMode, isEditModeAvailable)} />;
}
