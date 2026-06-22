import type { BlogViewMode } from "../../domain/blogPost";

const modes: Array<{ id: BlogViewMode; label: string }> = [
  { id: "grid", label: "Grid" },
  { id: "list", label: "List" },
  { id: "timeline", label: "Timeline" },
];

export default function BlogViewSwitcher({ value, onChange }: { value: BlogViewMode; onChange: (mode: BlogViewMode) => void }) {
  return (
    <div className="p-blog-view-switcher" role="group" aria-label="Blog display mode">
      {modes.map((mode) => (
        <button
          key={mode.id}
          type="button"
          className={`c-button ${value === mode.id ? "c-button--primary" : "c-button--secondary"}`}
          aria-pressed={value === mode.id}
          onClick={() => onChange(mode.id)}
        >
          {mode.label}
        </button>
      ))}
    </div>
  );
}
