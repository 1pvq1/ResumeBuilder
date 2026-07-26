import { classNames } from "../../../../../shared/lib/classNames";

export type ResumeEditorTabItem = {
  id: string;
  label: string;
  meta?: string;
};

export default function ResumeEditorTabs({
  items,
  activeIndex,
  ariaLabel,
  onSelect,
  compact = false,
}: {
  items: ResumeEditorTabItem[];
  activeIndex: number;
  ariaLabel: string;
  onSelect: (index: number) => void;
  compact?: boolean;
}) {
  return (
    <div
      className={classNames(
        "pg-resume-editor__tabs",
        compact ? "pg-resume-editor__tabs--compact" : undefined,
      )}
      role="tablist"
      aria-label={ariaLabel}
    >
      {items.map((item, index) => {
        const isActive = activeIndex === index;

        return (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            className={classNames(
              "pg-resume-editor__tab",
              compact ? "pg-resume-editor__tab--compact" : undefined,
              isActive ? "pg-resume-editor__tab--active" : undefined,
            )}
            onClick={() => onSelect(index)}
          >
            <span className="pg-resume-editor__tab-label">{item.label}</span>
            {item.meta ? <span className="pg-resume-editor__tab-meta">{item.meta}</span> : null}
          </button>
        );
      })}
    </div>
  );
}
