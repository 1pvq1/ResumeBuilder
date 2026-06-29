import type {
  ResumeTemplateCategory,
  ResumeTemplateFilter,
} from "../../../../content/types";

export default function ResumeTemplateFilterBar({
  filter,
  categories,
  tags,
  onChange,
  onClear,
}: {
  filter: ResumeTemplateFilter;
  categories: readonly ResumeTemplateCategory[];
  tags: readonly string[];
  onChange: (patch: Record<string, string | undefined>) => void;
  onClear: () => void;
}) {
  const hasFilters = Boolean(filter.categoryId || filter.tag || filter.query);

  return (
    <section className="c-card c-card--soft pg-resume-template-filter-bar" aria-label="Filter resume templates">
      <label className="pg-resume-template-filter-bar__search">
        <span>Search</span>
        <input
          className="c-field"
          type="search"
          value={filter.query ?? ""}
          onChange={(event) => onChange({ q: event.target.value || undefined })}
          placeholder="Search templates"
        />
      </label>
      <label>
        <span>Category</span>
        <select className="c-field" value={filter.categoryId ?? ""} onChange={(event) => onChange({ category: event.target.value || undefined })}>
          <option value="">All categories</option>
          {categories.map((category) => (
            <option key={category.id} value={category.id}>
              {category.label}
            </option>
          ))}
        </select>
      </label>
      <label>
        <span>Tag</span>
        <select className="c-field" value={filter.tag ?? ""} onChange={(event) => onChange({ tag: event.target.value || undefined })}>
          <option value="">All tags</option>
          {tags.map((tag) => (
            <option key={tag} value={tag}>
              {tag}
            </option>
          ))}
        </select>
      </label>
      {hasFilters ? (
        <button type="button" className="c-button c-button--ghost" onClick={onClear}>
          Clear filters
        </button>
      ) : null}
    </section>
  );
}
