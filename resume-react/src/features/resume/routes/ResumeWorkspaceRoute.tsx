import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { listResumeTemplateCards } from "../mappers/resumeTemplate.mapper";
import ResumeWorkspaceView from "../views/ResumeWorkspaceView";
import "../styles/entries/workspace.entry.css";
import { ResumeTemplateCatalogViewModel } from "../viewmodels/ResumeTemplateCatalogViewModel";
import { useResumeWorkspaceViewModel } from "../viewmodels/useResumeWorkspaceViewModel";

export default function ResumeWorkspaceRoute() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { documents, notice, handleDelete, handleDuplicate } = useResumeWorkspaceViewModel();
  const catalogViewModel = useMemo(
    () => new ResumeTemplateCatalogViewModel(listResumeTemplateCards()),
    [],
  );
  const catalogState = catalogViewModel.getState(searchParams);

  function update(patch: Record<string, string | undefined>) {
    setSearchParams(catalogViewModel.updateSearchParams(searchParams, patch));
  }

  return (
    <ResumeWorkspaceView
      notice={notice}
      documents={documents}
      catalog={catalogState}
      onDelete={handleDelete}
      onDuplicate={handleDuplicate}
      onTemplateFilterChange={update}
      onClearTemplateFilters={() => setSearchParams(catalogViewModel.updateSearchParams(searchParams, {
        category: undefined,
        tag: undefined,
        q: undefined,
      }))}
      onTemplateViewModeChange={(viewMode) => update({ view: viewMode === "grid" ? undefined : viewMode })}
    />
  );
}
