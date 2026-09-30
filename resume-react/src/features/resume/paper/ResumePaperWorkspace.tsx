import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { Link } from "react-router-dom";
import type { ResumePreviewZoom } from "../../../app/preferences/types";
import type { RenderableResume } from "../mappers/resumeRender.mapper";
import ResumePrintContents from "../components/viewer/ResumePrintContents";
import ResumeSections from "../components/viewer/ResumeSections";
import ResumeThemeScope from "../components/viewer/ResumeThemeScope";
import ResumePaperPage from "./ResumePaperPage";
import ResumePaperZoom from "./ResumePaperZoom";
import { RESUME_PAPER, resolvePaperZoom, type ResumePrintViewMode } from "./resumePaper";
import { useResumePagination } from "./useResumePagination";
import "./resume-paper.page.css";

export default function ResumePaperWorkspace({ resume, backHref, zoom, onZoomChange, highlightedTarget, toolbarActions, downloadAction }: {
  resume: RenderableResume; backHref?: string; zoom: ResumePreviewZoom;
  onZoomChange: (zoom: ResumePreviewZoom) => void; highlightedTarget?: string | null; toolbarActions?: ReactNode; downloadAction?: ReactNode;
}) {
  const { sourceRef, measuringRef, pages, ready, error } = useResumePagination(resume);
  const [view, setView] = useState<ResumePrintViewMode>("pages");
  const [thumbnails, setThumbnails] = useState(false);
  const [activePage, setActivePage] = useState(0);
  const [destinationsReady, setDestinationsReady] = useState(false);
  const [size, setSize] = useState({ width: 800, height: 900 });
  const viewportRef = useRef<HTMLDivElement>(null);
  const pagesRef = useRef<HTMLDivElement>(null);
  const pageRefs = useRef<(HTMLElement | null)[]>([]);
  const previousLocation = useRef("");
  const pendingPage = useRef<number | null>(null);
  const paperWidth = RESUME_PAPER.width * RESUME_PAPER.pixelsPerMm;
  const paperHeight = RESUME_PAPER.height * RESUME_PAPER.pixelsPerMm;
  const scale = view === "grid" ? Math.max(0.1, Math.min(0.38, (size.width - 32) / paperWidth)) : resolvePaperZoom(zoom, size.width - 32, size.height - 56);
  const printReady = ready && destinationsReady;

  useLayoutEffect(() => {
    const frame = requestAnimationFrame(() => {
      const host = pagesRef.current;
      if (!ready || !host) {
        setDestinationsReady(false);
        return;
      }
      const links = Array.from(host.querySelectorAll<HTMLAnchorElement>(".pg-resume-print__section-nav a[href^='#']"));
      setDestinationsReady(links.every((link) => {
        const id = link.getAttribute("href")?.slice(1);
        return id ? host.querySelector(`#${CSS.escape(id)}.resume-paper-destination`) !== null : false;
      }));
    });
    return () => cancelAnimationFrame(frame);
  }, [pages, ready]);

  useLayoutEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;
    const resize = new ResizeObserver(() => setSize({ width: viewport.clientWidth, height: viewport.clientHeight }));
    resize.observe(viewport);
    return () => resize.disconnect();
  }, []);

  function goToPage(index: number) {
    const page = Math.max(0, Math.min(pages.length - 1, index));
    setActivePage(page);
    previousLocation.current = pages[page]?.location || "";
    if (view === "grid") { pendingPage.current = page; setView("pages"); }
    else scrollToPage(page);
  }

  function scrollToPage(index: number) {
    const viewport = viewportRef.current;
    const page = pageRefs.current[index];
    if (!viewport || !page) return;
    // Do not scroll ancestor panes: Split editing is independently scrollable.
    viewport.scrollTo({ top: viewport.scrollTop + page.getBoundingClientRect().top - viewport.getBoundingClientRect().top - 16, behavior: "instant" });
  }

  useLayoutEffect(() => {
    if (!ready) return;
    const locationIndex = pages.findIndex((page) => page.location === previousLocation.current);
    const index = pendingPage.current ?? (locationIndex >= 0 ? locationIndex : Math.min(activePage, pages.length - 1));
    setActivePage(Math.max(0, index));
    const frame = requestAnimationFrame(() => {
      if (previousLocation.current || index > 0) scrollToPage(index);
      pendingPage.current = null;
    });
    // The content anchor, not zoom or pane width, determines location on repagination.
    return () => cancelAnimationFrame(frame);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pages, view, ready, scale]);

  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;
    const observer = new IntersectionObserver((entries) => {
      if (pendingPage.current !== null) return;
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
      if (!visible.length) return;
      const index = Number((visible[0].target as HTMLElement).dataset.pageIndex);
      setActivePage(index);
      previousLocation.current = pages[index]?.location || "";
    }, { root: viewport, rootMargin: "0px 0px -65% 0px", threshold: 0 });
    pageRefs.current.slice(0, pages.length).forEach((element) => { if (element) observer.observe(element); });
    return () => observer.disconnect();
  }, [pages, view]);

  return <ResumeThemeScope design={resume.design}>
    <div className="resume-paper-workspace" data-print-workspace={backHref ? "true" : undefined} data-ready={ready} data-pdf-ready={printReady}>
      <div className="resume-paper-toolbar u-hide-print" role="region" aria-label="A4 document controls">
        {backHref ? <Link className="c-button c-button--secondary" to={backHref}>Back</Link> : null}
        {toolbarActions}
        <div className="resume-paper-controls" aria-label="Page view">
          {(["pages", "grid"] as const).map((mode) => <button key={mode} type="button" className={`c-button c-button--${view === mode ? "primary" : "secondary"}`} aria-pressed={view === mode} onClick={() => setView(mode)}>{mode === "pages" ? "Pages" : "Grid"}</button>)}
        </div>
        <button type="button" className="c-button c-button--secondary" aria-expanded={thumbnails} onClick={() => setThumbnails(!thumbnails)}>Thumbnails</button>
        {backHref ? <ResumePaperZoom value={zoom} onChange={onZoomChange} /> : null}
        <div className="resume-paper-controls">
          <button type="button" className="c-button c-button--secondary" aria-label="Previous page" disabled={!ready || activePage === 0} onClick={() => goToPage(activePage - 1)}>Previous</button>
          <span aria-live="polite">{printReady ? `Page ${activePage + 1} of ${pages.length}` : error ? "Pages unavailable" : ready ? "Preparing PDF links..." : "Preparing pages..."}</span>
          <button type="button" className="c-button c-button--secondary" aria-label="Next page" disabled={!ready || activePage >= pages.length - 1} onClick={() => goToPage(activePage + 1)}>Next</button>
        </div>
        {downloadAction}
        {backHref ? <button type="button" className="c-button c-button--secondary" disabled={!printReady} onClick={() => { if (printReady) window.print(); }}>Print</button> : null}
      </div>
      {backHref ? <p className="resume-paper-help u-hide-print">Use Download PDF for working section links. Print uses your browser’s system dialog.</p> : null}
      {error ? <p className="resume-paper-help u-hide-print" role="alert">{error}</p> : null}
      <div className="resume-paper-browser" data-thumbnails={thumbnails}>
        {thumbnails ? <nav className="resume-paper-thumbnails u-hide-print" aria-label="Page thumbnails">
          {pages.map((page, index) => <button key={index} type="button" className="resume-paper-thumbnail" aria-label={`Go to page ${index + 1}`} aria-current={index === activePage ? "page" : undefined} onClick={() => goToPage(index)}>
            <span className="resume-paper-thumbnail__image"><ResumePaperPage page={page} decorative /></span>
            <span>Page {index + 1}</span>
          </button>)}
        </nav> : null}
        <div className="resume-paper-viewport" ref={viewportRef}>
          <div ref={pagesRef} className="resume-paper-pages" data-view={view} style={{ "--paper-scale": scale, "--paper-display-width": `${paperWidth * scale}px`, "--paper-display-height": `${paperHeight * scale}px` } as CSSProperties}>
            {pages.map((page, index) => <section key={index} className="resume-paper-page" data-page-index={index} ref={(element) => { pageRefs.current[index] = element; }} aria-label={`Page ${index + 1}`}>
              <div className="resume-paper-page__canvas"><ResumePaperPage page={page} highlightedTarget={highlightedTarget} /></div>
              {view === "grid" ? <button type="button" className="resume-paper-grid-target u-hide-print" aria-label={`Read page ${index + 1}`} onClick={() => goToPage(index)} /> : null}
              <span className="resume-paper-page__number u-hide-print">{index + 1} / {pages.length}</span>
            </section>)}
          </div>
        </div>
      </div>
      <div className="resume-paper-measurement" aria-hidden="true" inert>
        <div className="resume-paper-flow" ref={sourceRef}><ResumePrintContents resume={resume} /><ResumeSections resume={resume} printMode /></div>
        <div className="resume-paper-flow" ref={measuringRef} />
      </div>
    </div>
  </ResumeThemeScope>;
}
