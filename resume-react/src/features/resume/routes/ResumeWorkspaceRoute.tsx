import { listResumeTemplateCards } from "../mappers/resumeTemplate.mapper";
import ResumeWorkspaceView from "../views/ResumeWorkspaceView";
import { useResumeWorkspaceViewModel } from "../viewmodels/useResumeWorkspaceViewModel";

export default function ResumeWorkspaceRoute() {
  const { documents, notice, handleDelete, handleDuplicate } = useResumeWorkspaceViewModel();

  return (
    <ResumeWorkspaceView
      notice={notice}
      documents={documents}
      templates={listResumeTemplateCards()}
      onDelete={handleDelete}
      onDuplicate={handleDuplicate}
    />
  );
}
