import { randomUUID } from "node:crypto";

type ObjectRecord = Record<string, unknown>;
const object = (value: unknown): value is ObjectRecord => !!value && typeof value === "object" && !Array.isArray(value);
const list = (value: unknown): ObjectRecord[] => Array.isArray(value) ? value.filter(object) : [];

export interface MergeContext { resumeIds: Map<string, string>; portfolioIds: Map<string, string>; showcaseIds: Map<string, string>; blogIds: Map<string, string> }
export function newMergeContext(): MergeContext { return { resumeIds: new Map(), portfolioIds: new Map(), showcaseIds: new Map(), blogIds: new Map() }; }

export function legacyContentHasDivergence(key: string, existing: unknown, incoming: unknown) {
  if (!object(existing) || !object(incoming)) return true;
  const fields = key.startsWith("resume-documents:") ? ["documents"]
    : key.startsWith("blog-posts:") ? ["created", "overrides"]
      : key === "portfolio-drafts:v1" || key === "showcase-drafts:v1" ? ["drafts"]
        : key === "platform-content-sync:v1" ? ["decisions", "links"] : null;
  if (!fields) return JSON.stringify(existing) !== JSON.stringify(incoming);
  return fields.some((field) => {
    const id = (record: ObjectRecord) => field === "decisions" ? `${record.suggestionId}:${record.fingerprint}` : String(record.id);
    const current = new Map(list(existing[field]).map((record) => [id(record), record]));
    return list(incoming[field]).some((record) => current.has(id(record)) && JSON.stringify(current.get(id(record))) !== JSON.stringify(record));
  });
}

export function mergeLegacyContent(key: string, existing: unknown, incoming: unknown, context: MergeContext): unknown {
  if (!object(existing) || !object(incoming)) throw new Error(`Cannot keep both versions of ${key}.`);
  if (key.startsWith("resume-documents:")) return mergeResumes(existing, incoming, context);
  if (key.startsWith("blog-posts:")) return mergeBlog(existing, incoming, context);
  if (key === "portfolio-drafts:v1") return { ...existing, drafts: mergeById(list(existing.drafts), list(incoming.drafts), context.portfolioIds, (record) => ({ ...record, sourceResumeDocumentId: remap(context.resumeIds, record.sourceResumeDocumentId) })) };
  if (key === "showcase-drafts:v1") return { ...existing, drafts: mergeById(list(existing.drafts), list(incoming.drafts), context.showcaseIds, (record) => ({ ...record, sourcePortfolioDraftId: remap(context.portfolioIds, record.sourcePortfolioDraftId) })) };
  if (key === "platform-content-sync:v1") return {
    ...existing,
    decisions: mergeById(list(existing.decisions), list(incoming.decisions), new Map(), (record) => ({ ...record, linkedRecordId: remapAny(context, record.linkedRecordId) }), "suggestionId"),
    links: mergeById(list(existing.links), list(incoming.links), new Map(), (record) => ({ ...record, sourceDocumentId: remapAny(context, record.sourceDocumentId), targetRecordId: remapAny(context, record.targetRecordId) })),
  };
  // Singletons have no meaningful second live version. Retain the imported
  // alternative alongside the active value so it is never discarded.
  return { ...existing, importedAlternatives: [...(Array.isArray(existing.importedAlternatives) ? existing.importedAlternatives : []), incoming] };
}

export function remapImportedLegacyContent(key: string, incoming: unknown, context: MergeContext): unknown {
  if (!object(incoming)) return incoming;
  if (key === "portfolio-drafts:v1") return { ...incoming, drafts: list(incoming.drafts).map((record) => ({ ...record, sourceResumeDocumentId: remap(context.resumeIds, record.sourceResumeDocumentId) })) };
  if (key === "showcase-drafts:v1") return { ...incoming, drafts: list(incoming.drafts).map((record) => ({ ...record, sourceResumeDocumentId: remap(context.resumeIds, record.sourceResumeDocumentId), sourcePortfolioDraftId: remap(context.portfolioIds, record.sourcePortfolioDraftId) })) };
  if (key === "platform-content-sync:v1") return {
    ...incoming,
    decisions: list(incoming.decisions).map((record) => ({ ...record, linkedRecordId: remapAny(context, record.linkedRecordId) })),
    links: list(incoming.links).map((record) => ({ ...record, sourceDocumentId: remapAny(context, record.sourceDocumentId), targetRecordId: remapAny(context, record.targetRecordId) })),
  };
  return incoming;
}

function mergeResumes(existing: ObjectRecord, incoming: ObjectRecord, context: MergeContext) {
  const originals = list(existing.documents);
  const imports = list(incoming.documents);
  const existingById = new Map(originals.map((record) => [String(record.id), record]));
  const collidedGroups = new Set(imports.filter((record) => existingById.has(String(record.id)) && JSON.stringify(existingById.get(String(record.id))) !== JSON.stringify(record)).map((record) => String(record.translationGroupId)));
  const groupIds = new Map([...collidedGroups].map((group) => [group, randomUUID()]));
  const next = [...originals];
  for (const record of imports) {
    const id = String(record.id);
    const group = String(record.translationGroupId);
    const original = existingById.get(id);
    if (original && JSON.stringify(original) === JSON.stringify(record) && !collidedGroups.has(group)) continue;
    const newId = original ? randomUUID() : id;
    if (newId !== id) context.resumeIds.set(id, newId);
    next.push({ ...record, id: newId, translationGroupId: groupIds.get(group) ?? group });
  }
  return { ...existing, documents: next };
}

function mergeBlog(existing: ObjectRecord, incoming: ObjectRecord, context: MergeContext) {
  return {
    ...existing,
    created: mergeById(list(existing.created), list(incoming.created), context.blogIds),
    overrides: mergeById(list(existing.overrides), list(incoming.overrides), context.blogIds),
    deletedIds: [...new Set([...(Array.isArray(existing.deletedIds) ? existing.deletedIds : []), ...(Array.isArray(incoming.deletedIds) ? incoming.deletedIds : [])])],
  };
}

function mergeById(existing: ObjectRecord[], incoming: ObjectRecord[], ids: Map<string, string>, transform: (record: ObjectRecord) => ObjectRecord = (record) => record, idKey = "id") {
  const current = new Map(existing.map((record) => [String(record[idKey]), record]));
  const next = [...existing];
  for (const raw of incoming) {
    const record = transform(raw);
    const id = String(record[idKey]);
    const original = current.get(id);
    if (original && JSON.stringify(original) === JSON.stringify(record)) continue;
    const newId = original ? randomUUID() : id;
    if (newId !== id) ids.set(id, newId);
    next.push({ ...record, [idKey]: newId });
  }
  return next;
}

function remap(ids: Map<string, string>, value: unknown) { return typeof value === "string" ? ids.get(value) ?? value : value; }
function remapAny(context: MergeContext, value: unknown) {
  if (typeof value !== "string") return value;
  return context.resumeIds.get(value) ?? context.portfolioIds.get(value) ?? context.showcaseIds.get(value) ?? context.blogIds.get(value) ?? value;
}
