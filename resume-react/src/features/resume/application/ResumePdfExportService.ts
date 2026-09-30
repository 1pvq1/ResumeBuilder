import type { ResumePdfExportRequest, ResumePdfExporter, ResumePdfFileSaver } from "../../../domain/resume/pdf";

export class ResumePdfExportService {
  private readonly exporter: ResumePdfExporter;
  private readonly fileSaver: ResumePdfFileSaver;

  constructor(exporter: ResumePdfExporter, fileSaver: ResumePdfFileSaver) {
    this.exporter = exporter;
    this.fileSaver = fileSaver;
  }

  getAvailability(signal?: AbortSignal) {
    return this.exporter.getAvailability(signal);
  }

  async download(request: ResumePdfExportRequest, signal?: AbortSignal): Promise<void> {
    const file = await this.exporter.export(request, signal);
    signal?.throwIfAborted();
    this.fileSaver.save(file);
  }
}
