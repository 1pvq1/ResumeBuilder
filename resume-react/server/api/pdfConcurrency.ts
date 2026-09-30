export interface PdfConcurrencyGate {
  tryAcquire(): (() => void) | null;
}

export class FixedPdfConcurrencyGate implements PdfConcurrencyGate {
  private active = 0;
  private readonly limit: number;

  constructor(limit: number) {
    this.limit = Math.max(1, limit);
  }

  tryAcquire(): (() => void) | null {
    if (this.active >= this.limit) return null;
    this.active += 1;
    let released = false;
    return () => {
      if (released) return;
      released = true;
      this.active = Math.max(0, this.active - 1);
    };
  }
}
