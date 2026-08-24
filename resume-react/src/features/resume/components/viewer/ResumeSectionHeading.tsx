import type { ReactNode } from "react";
import { classNames } from "../../../../shared/lib/classNames";
import type { RenderableResume } from "../../mappers/resumeRender.mapper";
import ResumeIcon, { type ResumeSemanticIconId } from "./ResumeIcon";

export function ResumeSectionHeading({
  as: Tag = "div",
  glyph,
  provider,
  children,
  className,
}: {
  as?: "div" | "h2" | "h3";
  glyph: ResumeSemanticIconId;
  provider: RenderableResume["design"]["iconProvider"];
  children: ReactNode;
  className?: string;
}) {
  return (
    <Tag className={classNames("p-resume-icon-heading", className)}>
      <span className="p-resume-icon-heading__glyph">
        <ResumeIcon iconId={glyph} provider={provider} />
      </span>
      <span>{children}</span>
    </Tag>
  );
}
