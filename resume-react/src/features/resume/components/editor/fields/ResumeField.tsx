export default function ResumeField({
  label,
  value,
  onChange,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}) {
  return (
    <label className="pg-resume-editor__field">
      <span className="pg-resume-editor__field-label">{label}</span>
      <div className="c-field-shell">
        <input
          className="c-field-shell__input"
          value={value}
          placeholder={placeholder}
          onChange={(event) => onChange(event.target.value)}
        />
      </div>
    </label>
  );
}
