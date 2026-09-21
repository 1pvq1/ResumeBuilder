export interface TranslationLimiter {
  allow(clientId: string): boolean;
}

export class FixedWindowTranslationLimiter implements TranslationLimiter {
  private readonly windows = new Map<string, { start: number; count: number }>();
  private readonly now: () => number;
  private readonly limit: number;
  private readonly windowMs: number;

  constructor(now: () => number, limit: number, windowMs: number) {
    this.now = now;
    this.limit = limit;
    this.windowMs = windowMs;
  }

  allow(clientId: string): boolean {
    const current = this.now();
    const window = this.windows.get(clientId);
    if (!window || current - window.start >= this.windowMs) {
      this.windows.set(clientId, { start: current, count: 1 });
      if (this.windows.size > 10_000) {
        for (const [key, value] of this.windows) {
          if (current - value.start >= this.windowMs) this.windows.delete(key);
        }
      }
      return true;
    }
    if (window.count >= this.limit) return false;
    window.count += 1;
    return true;
  }
}
