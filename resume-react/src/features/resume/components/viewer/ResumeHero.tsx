import type { ReactNode } from "react";
import CyberpunkAvatarFrame from "../../../../shared/ui/CyberpunkAvatarFrame";
import type { RenderableResume } from "../../mappers/resumeRender.mapper";
import { formatResumeDisplayName } from "../../resumeIdentity";

export default function ResumeHero({
  resume,
  extraActions,
}: {
  resume: RenderableResume;
  extraActions?: ReactNode;
}) {
  const displayName = formatResumeDisplayName(resume.about) || resume.printTitle;

  return (
    <section className="c-card c-card--hero p-resume-hero">
      <div className="p-resume-hero__header">
        <CyberpunkAvatarFrame src={resume.about.avatar} alt={displayName} size="88px" />
        <div className="o-stack">
          <span className="p-resume-hero__meta">{resume.viewerEyebrow}</span>
          <h1>{displayName}</h1>
          <p className="p-resume-hero__meta">{resume.about.title}</p>
          <p className="p-resume-hero__meta">{resume.about.description}</p>
        </div>
      </div>

      <div className="p-resume-hero__actions">
        {resume.about.email ? (
          <a href={`mailto:${resume.about.email}`} className="c-button c-button--secondary">
            {resume.about.email}
          </a>
        ) : null}
        {resume.about.github ? (
          <a href={resume.about.github} target="_blank" rel="noreferrer" className="c-button c-button--secondary">
            GitHub
          </a>
        ) : null}
        {extraActions}
      </div>
    </section>
  );
}
