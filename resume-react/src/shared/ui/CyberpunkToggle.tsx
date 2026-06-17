export default function CyberpunkToggle({
  checked,
  label,
}: {
  checked: boolean;
  label?: string;
}) {
  return (
    <div className="c-toggle-wrap">
      <button type="button" className="c-toggle" aria-pressed={checked} title={label ?? (checked ? "Enabled" : "Disabled")}>
        <span className="c-toggle__track">
          <span className="c-toggle__thumb" />
          <span className="c-toggle__signal" />
        </span>
      </button>
      {label ? <span className="c-toggle__label">{label}</span> : null}
    </div>
  );
}
