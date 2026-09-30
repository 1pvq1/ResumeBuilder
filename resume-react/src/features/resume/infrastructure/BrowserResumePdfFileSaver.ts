import type { ResumePdfFile, ResumePdfFileSaver } from "../../../domain/resume/pdf";

interface ObjectUrlApi {
  createObjectURL(blob: Blob): string;
  revokeObjectURL(url: string): void;
}

export class BrowserResumePdfFileSaver implements ResumePdfFileSaver {
  private readonly documentRef: Document;
  private readonly objectUrls: ObjectUrlApi;
  private readonly scheduleCleanup: (callback: () => void) => void;

  constructor(documentRef: Document, objectUrls: ObjectUrlApi, scheduleCleanup: (callback: () => void) => void) {
    this.documentRef = documentRef;
    this.objectUrls = objectUrls;
    this.scheduleCleanup = scheduleCleanup;
  }

  save(file: ResumePdfFile): void {
    const url = this.objectUrls.createObjectURL(file.bytes);
    const anchor = this.documentRef.createElement("a");
    anchor.href = url;
    anchor.download = file.filename;
    anchor.hidden = true;
    this.documentRef.body.append(anchor);
    anchor.click();
    anchor.remove();
    this.scheduleCleanup(() => this.objectUrls.revokeObjectURL(url));
  }
}
