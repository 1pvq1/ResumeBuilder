export default function ResumeWorkspaceNotice({ notice }: { notice: string }) {
  return (
    <section className="c-card pg-resume-workspace__notice">
      <strong>Resume Workspace</strong>
      <p className="p-resume-hero__meta">{notice}</p>
    </section>
  );
}
