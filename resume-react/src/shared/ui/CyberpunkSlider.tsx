import type { CSSProperties } from "react";

export default function CyberpunkSlider({
  value,
  min = 0,
  max = 100,
}: {
  value: number;
  min?: number;
  max?: number;
}) {
  const normalized = Math.min(100, Math.max(0, ((value - min) / (max - min || 1)) * 100));

  return (
    <div className="c-slider" style={{ "--slider-value": `${normalized}%` } as CSSProperties} aria-hidden="true">
      <span className="c-slider__track" />
      <span className="c-slider__fill" />
      <span className="c-slider__thumb" />
      <span className="c-slider__markers">
        {Array.from({ length: 7 }).map((_, index) => (
          <span key={index} />
        ))}
      </span>
    </div>
  );
}
