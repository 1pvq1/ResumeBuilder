import ResumeIcon from "../../viewer/ResumeIcon";
import type { AppearanceChoicePreview } from "./AppearanceChoiceField";

function iconProviderFor(value: string) {
  return value === "material" || value === "lucide" ? value : "local";
}

export default function AppearanceChoicePreviewTile({ kind, value }: { kind: AppearanceChoicePreview; value: string }) {
  if (kind === "icon") {
    const provider = iconProviderFor(value);

    return (
      <span className="pg-resume-look-preview pg-resume-look-preview--icons" data-value={value} aria-hidden="true">
        <span className="pg-resume-look-preview__icon-sample"><ResumeIcon iconId="skills" provider={provider} /></span>
        <span className="pg-resume-look-preview__icon-sample"><ResumeIcon iconId="projects" provider={provider} /></span>
        <span className="pg-resume-look-preview__icon-sample"><ResumeIcon iconId="certificates" provider={provider} /></span>
      </span>
    );
  }

  if (kind === "tag" || kind === "tag-display") {
    return (
      <span className="pg-resume-look-preview pg-resume-look-preview--tags" data-kind={kind} data-value={value} aria-hidden="true">
        <span className="pg-resume-look-preview__tag">
          <span className="pg-resume-look-preview__tag-icon"><ResumeIcon iconId="frontend" provider="local" /></span>
          <span className="pg-resume-look-preview__tag-label">TS</span>
        </span>
        <span className="pg-resume-look-preview__tag">
          <span className="pg-resume-look-preview__tag-icon"><ResumeIcon iconId="tooling" provider="local" /></span>
          <span className="pg-resume-look-preview__tag-label">Git</span>
        </span>
      </span>
    );
  }

  if (kind === "composition") {
    return (
      <span className="pg-resume-look-preview pg-resume-look-preview--composition" data-value={value} aria-hidden="true">
        <span /><span /><span />
      </span>
    );
  }

  if (kind === "certificate-media") {
    return (
      <span className="pg-resume-look-preview pg-resume-look-preview--certificate-media" data-value={value} aria-hidden="true">
        <span className="pg-resume-look-preview__certificate-image" />
        <span className="pg-resume-look-preview__certificate-copy"><i /><i /></span>
      </span>
    );
  }

  if (kind === "avatar") {
    return (
      <span className="pg-resume-look-preview pg-resume-look-preview--avatar" data-value={value} aria-hidden="true">
        <span className="pg-resume-look-preview__avatar" />
        <span className="pg-resume-look-preview__copy"><i /><i /></span>
      </span>
    );
  }

  return (
    <span className={`pg-resume-look-preview pg-resume-look-preview--${kind}`} data-value={value} aria-hidden="true">
      <span /><span /><span />
    </span>
  );
}
