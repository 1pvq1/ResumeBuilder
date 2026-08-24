import { useResumeEditorPreviewField } from "../useResumeEditorPreviewField";
import ArrayItemToolbar from "./ArrayItemToolbar";
import { moveItem, removeItem, updateStringList } from "../../../viewmodels/useResumeDocumentEditorViewModel";

export default function StringListEditor({
  label,
  items,
  emptyLabel,
  addLabel = "Add item",
  placeholder,
  onChange,
  previewTargetId,
}: {
  label: string;
  items: string[];
  emptyLabel: string;
  addLabel?: string;
  placeholder?: string;
  onChange: (items: string[]) => void;
  previewTargetId?: string;
}) {
  const { onFocus, onBlur } = useResumeEditorPreviewField(previewTargetId);

  return (
    <div className="pg-resume-editor__array">
      <div className="pg-resume-editor__section-header">
        <h4>{label}</h4>
        <button
          type="button"
          className="c-button c-button--secondary"
          onClick={() => onChange([...items, ""])}
        >
          {addLabel}
        </button>
      </div>

      {items.length ? (
        items.map((item, index) => (
          <div key={`${label}-${index}`} className="pg-resume-editor__list-row">
            <label className="pg-resume-editor__field">
              <span className="pg-resume-editor__field-label">{`${label} ${index + 1}`}</span>
              <div className="c-field-shell">
                <input
                  className="c-field-shell__input"
                  value={item}
                  placeholder={placeholder}
                  onFocus={onFocus}
                  onBlur={onBlur}
                  onChange={(event) => onChange(updateStringList(items, index, event.target.value))}
                />
              </div>
            </label>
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
