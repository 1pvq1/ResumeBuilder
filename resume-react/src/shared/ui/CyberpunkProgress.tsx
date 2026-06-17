import type { CSSProperties } from "react";

export default function CyberpunkProgress({
  value,
  label,
  variant = "linear",
}: {
  value: number;
  label?: string;
  variant?: "linear" | "segmented" | "radial";
}) {
  const normalized = Math.min(100, Math.max(0, value));

  if (variant === "radial") {
    return (
      <div className="c-progress c-progress--radial" style={{ "--progress": normalized } as CSSProperties}>
        <div className="c-progress__ring">
          <span className="c-progress__value">{Math.round(normalized)}%</span>
        </div>
        {label ? <span className="c-progress__label">{label}</span> : null}
      </div>
    );
  }

  return (
    <div className={`c-progress c-progress--${variant}`}>
      {label ? <span className="c-progress__label">{label}</span> : null}
      <div className="c-progress__bar">
        <span className="c-progress__fill" style={{ "--progress": normalized } as CSSProperties} />
        {variant === "segmented" ? (
          <span className="c-progress__segments" aria-hidden="true">
            {Array.from({ length: 8 }).map((_, index) => (
              <span key={index} />
            ))}
          </span>
        ) : null}
      </div>
    </div>
  );
}
