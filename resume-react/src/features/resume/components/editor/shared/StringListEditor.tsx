import ArrayItemToolbar from "./ArrayItemToolbar";
import ResumeTextAreaField from "../fields/ResumeTextAreaField";
import { moveItem, removeItem, updateStringList } from "../../../viewmodels/useResumeDocumentEditorViewModel";

export default function StringListEditor({
  label,
  items,
  emptyLabel,
  onChange,
}: {
  label: string;
  items: string[];
  emptyLabel: string;
  onChange: (items: string[]) => void;
}) {
  return (
    <div className="pg-resume-editor__array">
      <div className="pg-resume-editor__section-header">
        <h4>{label}</h4>
        <button
          type="button"
          className="c-button c-button--secondary"
          onClick={() => onChange([...items, ""])}
        >
          Add item
        </button>
      </div>

      {items.length ? (
        items.map((item, index) => (
          <div key={`${label}-${index}`} className="c-card c-card--soft pg-resume-editor__array-item">
            <ResumeTextAreaField
              label={`${label} ${index + 1}`}
              value={item}
              onChange={(value) => onChange(updateStringList(items, index, value))}
              rows={3}
            />

            <ArrayItemToolbar
              canMoveUp={index > 0}
              canMoveDown={index < items.length - 1}
              onMoveUp={() => onChange(moveItem(items, index, -1))}
              onMoveDown={() => onChange(moveItem(items, index, 1))}
              onRemove={() => onChange(removeItem(items, index))}
            />
          </div>
        ))
      ) : (
        <p className="p-resume-hero__meta">{emptyLabel}</p>
      )}
    </div>
  );
}
