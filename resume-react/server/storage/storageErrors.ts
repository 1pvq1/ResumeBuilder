export class StorageConflict extends Error {
  readonly revision: number;
  constructor(revision: number) { super("Content was changed in another browser."); this.revision = revision; }
}

export class StorageValidationError extends Error {}
