import { useResumeCreateViewModel } from "../viewmodels/useResumeCreateViewModel";
import "../styles/entries/workspace.entry.css";

export default function ResumeCreateRoute() {
  useResumeCreateViewModel();

  return (
    <div className="o-container pg-resume-index">
      <section className="c-card pg-resume-workspace__empty">
        <h2>Creating your resume...</h2>
      </section>
    </div>
  );
}
