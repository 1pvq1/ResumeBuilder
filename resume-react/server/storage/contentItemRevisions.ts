const collections: Record<string, string[]> = {
  "resume-documents:v7": ["documents"],
  "blog-posts:v2": ["created", "overrides"],
  "portfolio-drafts:v1": ["drafts"],
  "showcase-drafts:v1": ["drafts"],
  "platform-content-sync:v1": ["decisions", "links"],
};

function items(key: string, value: unknown) {
  const fields = collections[key] ?? [];
  const payload = value && typeof value === "object" ? value as Record<string, unknown> : {};
  const map = new Map<string, unknown>();
  for (const field of fields) {
    const records = Array.isArray(payload[field]) ? payload[field] : [];
    for (const record of records) {
      if (!record || typeof record !== "object") continue;
      const row = record as Record<string, unknown>;
      const id = field === "decisions" ? `${row.suggestionId}:${row.fingerprint}` : row.id;
      if (typeof id === "string") map.set(`${field}:${id}`, record);
    }
  }
  return map;
}

export function nextContentItemRevisions(key: string, previousValue: unknown, nextValue: unknown, previousRevisions: Record<string, number> = {}) {
  const previous = items(key, previousValue);
  const next = items(key, nextValue);
  const revisions = { ...previousRevisions };
  for (const itemKey of new Set([...previous.keys(), ...next.keys()])) {
    if (JSON.stringify(previous.get(itemKey)) !== JSON.stringify(next.get(itemKey))) revisions[itemKey] = (revisions[itemKey] ?? 0) + 1;
  }
  return revisions;
}
