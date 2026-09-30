export class StagedContentStorage {
  private readonly source: Pick<Storage, "getItem">;
  private readonly changes = new Map<string, string>();
  constructor(source: Pick<Storage, "getItem">) { this.source = source; }
  getItem(key: string) { return this.changes.get(key) ?? this.source.getItem(key); }
  setItem(key: string, value: string) { this.changes.set(key, value); }
  removeItem(key: string) { this.changes.delete(key); }
  values() { return Object.fromEntries([...this.changes].map(([key, value]) => [key, JSON.parse(value) as unknown])); }
}
