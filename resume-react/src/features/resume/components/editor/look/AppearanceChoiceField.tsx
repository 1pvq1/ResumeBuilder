import { classNames } from "../../../../../shared/lib/classNames";
import AppearanceChoicePreviewTile from "./AppearanceChoicePreviewTile";

export type AppearanceChoicePreview =
  | "theme"
  | "width"
  | "spacing"
  | "card-padding"
  | "radius"
  | "avatar"
  | "tag"
  | "tag-display"
  | "icon"
  | "composition"
  | "certificate-media";

export default function AppearanceChoiceField<T extends string>({
  label,
  value,
  options,
  onSelect,
  description,
  preview,
}: {
  label: string;
  value: T;
  options: Array<{ id: T; label: string }>;
  onSelect: (value: T) => void;
  description?: string;
  preview?: AppearanceChoicePreview;
}) {
  const selectedLabel = options.find((option) => option.id === value)?.label ?? value;

  return (
    <div className="pg-resume-look-choice">
      <div className="pg-resume-look-choice__header">
        <div>
          <span className="pg-resume-look-choice__label">{label}</span>
          {description ? <span className="pg-resume-look-choice__description">{description}</span> : null}
        </div>
        <span className="pg-resume-look-choice__value">{selectedLabel}</span>
      </div>
      <div className={classNames("pg-resume-look-choice__options", preview ? "pg-resume-look-choice__options--visual" : undefined)} role="group" aria-label={label}>
        {options.map((option) => (
          <button
            key={option.id}
            type="button"
            className={classNames(
              "c-button",
              option.id === value ? "c-button--primary" : "c-button--secondary",
              "pg-resume-look-choice__button",
              preview ? "pg-resume-look-choice__button--visual" : undefined,
            )}
            aria-pressed={option.id === value}
            onClick={() => onSelect(option.id)}
          >
            {preview ? <AppearanceChoicePreviewTile kind={preview} value={option.id} /> : null}
            <span className="pg-resume-look-choice__button-label">{option.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
