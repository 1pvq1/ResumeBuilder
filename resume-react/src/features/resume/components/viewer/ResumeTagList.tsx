import type { ResumeDesignSettings, ResumeSectionId } from "../../../../content/types";
import { classNames } from "../../../../shared/lib/classNames";
import { resolveResumeSectionAppearance } from "../../resumeDesign";
import ResumeIcon from "./ResumeIcon";
import { resolveResumeTagIconId } from "./resumeIcon.helpers";
import { resolveResumeBrandIcon } from "./ResumeBrandIcon";

export default function ResumeTagList({
  items,
  sectionId,
  design,
  className,
  itemClassName,
}: {
  items: string[];
  sectionId: ResumeSectionId;
  design: ResumeDesignSettings;
  className?: string;
  itemClassName?: string;
}) {
  const appearance = resolveResumeSectionAppearance(design, sectionId);

  return (
    <ul
      className={classNames(
        "c-tag-list",
        "p-resume-tag-list",
        appearance.tagDisplayMode === "icon" ? "p-resume-tag-list--icon-only" : undefined,
        appearance.tagDisplayMode === "icon-text" ? "p-resume-tag-list--icon-text" : undefined,
        className,
      )}
    >
      {items.map((item) => {
        const BrandIcon = appearance.tagIconProvider === "brand" ? resolveResumeBrandIcon(item) : null;
        const semanticProvider = appearance.tagIconProvider === "brand" ? null : appearance.tagIconProvider;
        const iconId = resolveResumeTagIconId(item);
        const showIcon = appearance.tagDisplayMode !== "text" && (appearance.tagIconProvider !== "brand" || BrandIcon !== null);
        const showText = appearance.tagDisplayMode !== "icon" || (appearance.tagIconProvider === "brand" && BrandIcon === null);

        return (
          <li
            key={item}
            className={classNames(
              "c-tag",
              "p-resume-tag",
              showIcon ? "p-resume-tag--with-icon" : undefined,
              !showText ? "p-resume-tag--icon-only" : undefined,
              itemClassName,
            )}
            title={item}
            aria-label={!showText ? item : undefined}
          >
            {showIcon && BrandIcon ? <BrandIcon className="p-resume-tag__brand-icon" aria-hidden="true" focusable="false" /> : null}
            {showIcon && !BrandIcon && semanticProvider ? <ResumeIcon iconId={iconId} provider={semanticProvider} className="p-resume-tag__icon" /> : null}
            {showText ? <span>{item}</span> : <span className="p-resume-tag__sr">{item}</span>}
          </li>
        );
      })}
    </ul>
  );
}
