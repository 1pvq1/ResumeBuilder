import AvatarFrame from "../../../../../shared/ui/components/AvatarFrame";
import { deriveResumeExpertise } from "../../../mappers/resumeRender.mapper";
import { resolveResumeSectionAppearance } from "../../../resumeDesign";
import { describeResumeNameStyle, formatResumeDisplayName } from "../../../resumeIdentity";
import ResumeIcon, { type ResumeSemanticIconId } from "../ResumeIcon";
import ResumeTagList from "../ResumeTagList";
import {
  getPreviewTargetAttributes,
  getResumeSectionClassName,
} from "../resumeSectionView.helpers";
import { ResumeSectionHeading } from "../ResumeSectionHeading";
import type { ResumeSectionViewProps } from "../resumeSectionView.types";

function AboutContactItem({
  glyph,
  provider,
  label,
  value,
  href,
  targetId,
  highlightedPreviewTargetId,
}: {
  glyph: ResumeSemanticIconId;
  provider: ResumeSectionViewProps["resume"]["design"]["iconProvider"];
  label: string;
  value: string;
  href: string;
  targetId: string;
  highlightedPreviewTargetId?: string | null;
}) {
  const external = href.startsWith("http");

  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noreferrer" : undefined}
      className="p-resume-contact-panel__item"
      {...getPreviewTargetAttributes(targetId, highlightedPreviewTargetId)}
    >
      <span className="p-resume-contact-panel__heading">
        <ResumeIcon iconId={glyph} provider={provider} className="p-resume-contact-panel__glyph" />
        <strong className="p-resume-contact-panel__label">{label}</strong>
      </span>
      <span className="p-resume-contact-panel__value">{value}</span>
    </a>
  );
}

function splitExpertiseRows(expertise: string[]) {
  const featured = expertise.slice(0, 3);
  const supporting = expertise.slice(3);
  if (!supporting.length) return { featured, supportingRows: [] as string[][] };
  if (supporting.length <= 3) return { featured, supportingRows: [supporting] };

  const rowSize = Math.ceil(supporting.length / 2);
  return {
    featured,
    supportingRows: [supporting.slice(0, rowSize), supporting.slice(rowSize)].filter((row) => row.length),
  };
}

function AboutExpertise({
  expertise,
  resume,
  highlightedPreviewTargetId,
}: Pick<ResumeSectionViewProps, "resume" | "highlightedPreviewTargetId"> & { expertise: string[] }) {
  const { featured, supportingRows } = splitExpertiseRows(expertise);
  const appearance = resolveResumeSectionAppearance(resume.design, "about");

  return (
    <div className="o-stack p-resume-about__expertise" {...getPreviewTargetAttributes("about.expertise", highlightedPreviewTargetId)}>
      <div className="p-resume-about__expertise-header">
        <ResumeSectionHeading glyph="skillTags" provider={appearance.iconProvider} className="p-resume-inline-heading">
          Skills &amp; Expertise
        </ResumeSectionHeading>
        <span className="p-resume-about__expertise-kicker">Primary toolkit</span>
      </div>
      <div className="p-resume-about__expertise-board">
        <div className="p-resume-about__expertise-featured">
          <ResumeTagList
            items={featured}
            sectionId="about"
            design={resume.design}
            className="p-resume-about__expertise-row p-resume-about__expertise-row--featured"
            itemClassName="p-resume-about__expertise-tag p-resume-about__expertise-tag--featured"
          />
        </div>
        {supportingRows.length ? (
          <div className="p-resume-about__expertise-supporting">
            {supportingRows.map((row, index) => (
              <ResumeTagList
                key={index}
                items={row}
                sectionId="about"
                design={resume.design}
                className="p-resume-about__expertise-row p-resume-about__expertise-row--supporting"
                itemClassName="p-resume-about__expertise-tag"
              />
            ))}
          </div>
        ) : null}
      </div>
    </div>
  );
}

export function ResumeAboutView({ resume, printMode, highlightedPreviewTargetId }: ResumeSectionViewProps) {
  const expertise = deriveResumeExpertise(resume);
  const displayName = formatResumeDisplayName(resume.about) || resume.printTitle;
  const appearance = resolveResumeSectionAppearance(resume.design, "about");
  const hasContact = Boolean(resume.about.email || resume.about.github || resume.about.phone);

  return (
    <section id="about" className={getResumeSectionClassName(printMode, "p-resume-about")}>
      <h2 className="p-resume-section__title">About</h2>
      <div className="p-resume-about__layout">
        <div className="p-resume-about__summary">
          <div className="p-resume-about__identity">
            <div {...getPreviewTargetAttributes("about.avatar", highlightedPreviewTargetId)}>
              <AvatarFrame
                src={resume.about.avatar}
                alt={displayName}
                size={printMode ? "var(--resume-avatar-size-print, 80px)" : "var(--resume-avatar-size, 96px)"}
              />
            </div>
            <div className="o-stack">
              <ResumeSectionHeading as="h3" glyph="aboutProfile" provider={appearance.iconProvider} className="p-resume-section__subtitle">
                Personal Profile
              </ResumeSectionHeading>
              <div className="o-stack">
                <div {...getPreviewTargetAttributes("about.name", highlightedPreviewTargetId)}>
                  <h3 className="p-resume-about__name">{displayName}</h3>
                </div>
                <p className="p-resume-about__name-style" {...getPreviewTargetAttributes("about.nameStyle", highlightedPreviewTargetId)}>
                  {describeResumeNameStyle(resume.about.englishNameStyle)}
                </p>
                {resume.about.title ? (
                  <p className="p-resume-about__role" {...getPreviewTargetAttributes("about.title", highlightedPreviewTargetId)}>{resume.about.title}</p>
                ) : null}
              </div>
            </div>
          </div>
          {resume.viewerEyebrow ? (
            <div className="o-stack" {...getPreviewTargetAttributes("about.summary", highlightedPreviewTargetId)}>
              <strong className="p-resume-about__label">Career Summary</strong>
              <p className="p-resume-hero__meta">{resume.viewerEyebrow}</p>
            </div>
          ) : null}
          {resume.about.description ? (
            <div className="o-stack" {...getPreviewTargetAttributes("about.bio", highlightedPreviewTargetId)}>
              <strong className="p-resume-about__label">Personal Bio</strong>
              <p>{resume.about.description}</p>
            </div>
          ) : null}
        </div>
        {hasContact || expertise.length ? (
          <div className="p-resume-about__details">
            {hasContact ? (
              <div className="c-card c-card--soft p-resume-contact-panel">
                {resume.about.email ? <AboutContactItem glyph="mail" provider={appearance.iconProvider} label="Email" value={resume.about.email} href={`mailto:${resume.about.email}`} targetId="about.contact.email" highlightedPreviewTargetId={highlightedPreviewTargetId} /> : null}
                {resume.about.github ? <AboutContactItem glyph="link" provider={appearance.iconProvider} label="Git Repositories" value={resume.about.github} href={resume.about.github} targetId="about.contact.github" highlightedPreviewTargetId={highlightedPreviewTargetId} /> : null}
                {resume.about.phone ? <AboutContactItem glyph="phone" provider={appearance.iconProvider} label="Phone" value={resume.about.phone} href={`tel:${resume.about.phone}`} targetId="about.contact.phone" highlightedPreviewTargetId={highlightedPreviewTargetId} /> : null}
              </div>
            ) : null}
            {expertise.length ? <AboutExpertise expertise={expertise} resume={resume} highlightedPreviewTargetId={highlightedPreviewTargetId} /> : null}
          </div>
        ) : null}
      </div>
    </section>
  );
}
