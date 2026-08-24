import { useResumeEditorPreviewField } from "../useResumeEditorPreviewField";

export default function ResumeSelectField<T extends string>({
  label,
  value,
  options,
  onChange,
  previewTargetId,
}: {
  label: string;
  value: T;
  options: Array<{ id: T; label: string }>;
  onChange: (value: T) => void;
  previewTargetId?: string;
}) {
  const { onFocus, onBlur } = useResumeEditorPreviewField(previewTargetId);

  return (
    <label className="pg-resume-editor__field">
      <span className="pg-resume-editor__field-label">{label}</span>
      <div className="c-field-shell">
        <select
          className="c-field-shell__input"
          value={value}
          onFocus={onFocus}
          onBlur={onBlur}
          onChange={(event) => onChange(event.target.value as T)}
        >
          {options.map((option) => (
            <option key={option.id} value={option.id}>
              {option.label}
            </option>
          ))}
        </select>
      </div>
    </label>
  );
}
