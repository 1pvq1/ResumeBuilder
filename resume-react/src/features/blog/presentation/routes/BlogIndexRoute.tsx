import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { useAppPreferences } from "../../../../app/preferences/AppPreferencesProvider";
import { useBlogContentSource } from "../../../../app/BlogContentSourceProvider";
import type { BlogModule } from "../../application/BlogModule";
import type { BlogViewMode } from "../../domain/blogPost";
import BlogIndexView from "../views/BlogIndexView";
import { BlogIndexViewModel } from "../viewmodels/BlogIndexViewModel";
import { canAccessBlogAuthoring } from "../viewmodels/blogAuthoringAccess";

export default function BlogIndexRoute({ module }: { module: BlogModule }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const { appMode, isEditModeAvailable } = useAppPreferences();
  const contentSource = useBlogContentSource();
  const viewModel = useMemo(() => new BlogIndexViewModel(module.queries), [module]);
  const state = viewModel.getState(searchParams);
  const canEdit = canAccessBlogAuthoring(appMode, isEditModeAvailable);

  function update(patch: Record<string, string | undefined>) {
    setSearchParams(viewModel.updateSearchParams(searchParams, patch));
  }

  return <BlogIndexView
    state={state}
    canEdit={canEdit}
    contentState={contentSource.state}
    contentError={contentSource.error}
    onFilterChange={update}
    onClearFilters={() => setSearchParams(viewModel.updateSearchParams(searchParams, { category: undefined, tag: undefined, q: undefined }))}
    onViewModeChange={(view: BlogViewMode) => update({ view: view === "grid" ? undefined : view })}
  />;
}
