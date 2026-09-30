type JsonRecord = Record<string, unknown>;
const asRecord = (value: unknown): JsonRecord | null => value && typeof value === "object" && !Array.isArray(value) ? value as JsonRecord : null;
const asArray = (value: unknown): JsonRecord[] => Array.isArray(value) ? value.filter((entry): entry is JsonRecord => !!asRecord(entry)) : [];
const same = (left: unknown, right: unknown) => JSON.stringify(left) === JSON.stringify(right);

export function mergeConcurrentContent(key: string, base: unknown, incoming: unknown, remote: unknown): unknown | null {
  const old = asRecord(base) ?? {};
  const next = asRecord(incoming);
  const latest = asRecord(remote);
  if (!next || !latest) return null;
  if (key.startsWith("resume-documents:")) return mergePayload(old, next, latest, ["documents"]);
  if (key === "portfolio-drafts:v1" || key === "showcase-drafts:v1") return mergePayload(old, next, latest, ["drafts"]);
  if (key.startsWith("blog-posts:")) return mergePayload(old, next, latest, ["created", "overrides", "deletedIds"]);
  if (key === "platform-content-sync:v1") return mergePayload(old, next, latest, ["decisions", "links"]);
  return null;
}

function mergePayload(base: JsonRecord, incoming: JsonRecord, remote: JsonRecord, keys: string[]) {
  const merged: JsonRecord = { ...remote };
  for (const key of keys) {
    const id = key === "decisions" ? (item: JsonRecord) => `${item.suggestionId}:${item.fingerprint}` : (item: JsonRecord) => String(item.id ?? item);
    const old = new Map(asArray(base[key]).map((item) => [id(item), item]));
    const next = new Map(asArray(incoming[key]).map((item) => [id(item), item]));
    const current = new Map(asArray(remote[key]).map((item) => [id(item), item]));
    if (key === "deletedIds") {
      const oldIds = new Set(Array.isArray(base[key]) ? base[key] : []);
      const nextIds = new Set(Array.isArray(incoming[key]) ? incoming[key] : []);
      const currentIds = new Set(Array.isArray(remote[key]) ? remote[key] : []);
      for (const value of oldIds) if (!nextIds.has(value) && currentIds.has(value)) return null;
      for (const value of nextIds) if (!oldIds.has(value)) currentIds.add(value);
      merged[key] = [...currentIds];
      continue;
    }
    for (const [itemId, previous] of old) {
      const changed = !same(previous, next.get(itemId));
      if (!changed) continue;
      if (!same(previous, current.get(itemId))) return null;
      if (next.has(itemId)) current.set(itemId, next.get(itemId)!);
      else current.delete(itemId);
    }
    for (const [itemId, item] of next) {
      if (old.has(itemId)) continue;
      if (current.has(itemId) && !same(current.get(itemId), item)) return null;
      current.set(itemId, item);
    }
    merged[key] = [...current.values()];
  }
  return merged;
}
