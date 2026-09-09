import { RESUME_PAPER, type ResumePaperPage } from "./resumePaper";

const clone = (node: HTMLElement, deep = true) => node.cloneNode(deep) as HTMLElement;
const number = (value: string) => Number.parseFloat(value) || 0;
const heading = (node: Element) => node.matches("h1,h2,h3,h4,h5,h6,.p-resume-section__title,.p-resume-inline-heading");
const atomic = (node: Element) => node.matches("article,p,li,nav,figure,svg,img,.p-resume-about__identity,.p-resume-contact-panel__item");
const indivisible = (node: Element) => node.matches("svg,img,figure,nav,h1,h2,h3,h4,h5,h6");

interface Split { head: HTMLElement | null; tail: HTMLElement | null }

/** Measure real, unscaled DOM. Grid rows split as rows; parallel columns keep their widths. */
export function paginateResume(source: HTMLElement, measuringHost: HTMLElement): ResumePaperPage[] {
  const width = (RESUME_PAPER.width - RESUME_PAPER.left - RESUME_PAPER.right) * RESUME_PAPER.pixelsPerMm;
  // A small physical rounding reserve avoids a subpixel turning into an extra browser page.
  const capacity = (RESUME_PAPER.height - RESUME_PAPER.top - RESUME_PAPER.bottom) * RESUME_PAPER.pixelsPerMm - 1;
  const pageGap = number(getComputedStyle(source).rowGap);

  function inspect(node: HTMLElement, availableWidth: number, ancestors: HTMLElement[] = []) {
    let parent = measuringHost;
    measuringHost.replaceChildren();
    for (const ancestor of ancestors) {
      const shell = clone(ancestor, false);
      Object.assign(shell.style, { display: "block", width: `${availableWidth}px`, padding: "0", margin: "0", border: "0" });
      parent.append(shell);
      parent = shell;
    }
    const copy = clone(node);
    copy.style.width = `${availableWidth}px`;
    parent.append(copy);
    const rect = copy.getBoundingClientRect();
    const style = getComputedStyle(copy);
    return {
      height: rect.height + number(style.marginTop) + number(style.marginBottom),
      bottom: number(style.paddingBottom) + number(style.borderBottomWidth) + number(style.marginBottom),
      children: Array.from(copy.children).map((child) => {
        const box = child.getBoundingClientRect();
        return { width: box.width, top: box.top - rect.top, left: box.left - rect.left, height: box.height };
      }),
      columns: style.display === "grid" ? style.gridTemplateColumns.split(" ").length : 1,
    };
  }

  function continuation(node: HTMLElement) {
    node.removeAttribute("id");
    node.removeAttribute("data-paper-anchor");
    node.dataset.paperContinuation = "true";
    return node;
  }

  function splitText(node: HTMLElement, height: number, availableWidth: number, ancestors: HTMLElement[]): Split {
    const text = node.textContent || "";
    const walker = document.createTreeWalker(node, NodeFilter.SHOW_TEXT);
    const texts: Text[] = [];
    while (walker.nextNode()) texts.push(walker.currentNode as Text);
    if (!texts.length) return { head: null, tail: node };
    function fragment(start: number, end: number) {
      const range = document.createRange();
      function point(offset: number): [Text, number] {
        for (const part of texts) {
          if (offset <= part.length) return [part, offset];
          offset -= part.length;
        }
        return [texts[texts.length - 1], texts[texts.length - 1].length];
      }
      range.setStart(...point(start));
      range.setEnd(...point(end));
      const shell = clone(node, false);
      shell.append(range.cloneContents());
      return shell;
    }
    let low = 0;
    let high = text.length;
    while (low < high) {
      const middle = Math.ceil((low + high) / 2);
      if (inspect(fragment(0, middle), availableWidth, ancestors).height <= height) low = middle;
      else high = middle - 1;
    }
    // Prefer word boundaries; unbroken URLs still make progress at measured character boundaries.
    const boundary = text.slice(0, low).search(/\s+\S*$/);
    if (boundary > 0) low = boundary + 1;
    if (!low) return { head: null, tail: node };
    return { head: fragment(0, low), tail: low < text.length ? continuation(fragment(low, text.length)) : null };
  }

  function split(node: HTMLElement, height: number, availableWidth: number, fullHeight: number, ancestors: HTMLElement[] = [], depth = 0): Split {
    const layout = inspect(node, availableWidth, ancestors);
    if (layout.height <= height + 0.1) return { head: node, tail: null };
    if (height < 20 || depth > 30) return { head: null, tail: node };
    if (indivisible(node) || (atomic(node) && layout.height <= fullHeight && height < fullHeight - 1)) {
      return { head: null, tail: node };
    }
    const children = Array.from(node.children) as HTMLElement[];
    const hasBlockChildren = children.some((child) => !child.matches("span,strong,em,a,b,i,br,code,small"));
    if (!children.length || !hasBlockChildren || node.matches("p,li")) return splitText(node, height, availableWidth, ancestors);

    const head = clone(node, false);
    const tail = continuation(clone(node, false));
    const childAncestors = [...ancestors, node];
    let index = 0;
    while (index < children.length) {
      const rowStart = index;
      // Grid rows are atomic when short. Oversized rows continue both columns in parallel.
      const row = [children[index++]];
      if (layout.columns > 1) {
        while (index < children.length && Math.abs(layout.children[index].top - layout.children[rowStart].top) < 1) row.push(children[index++]);
      }
      row.forEach((child) => head.append(clone(child)));
      const candidate = inspect(head, availableWidth, ancestors);
      if (candidate.height <= height) continue;
      row.forEach(() => head.lastElementChild?.remove());

      // Measure the exact row offset inside the prefix, including grid gaps and card padding.
      const probe = clone(head);
      row.forEach((child) => probe.append(clone(child)));
      const probeLayout = inspect(probe, availableWidth, ancestors);
      const firstChildIndex = head.children.length;
      const rowTop = probeLayout.children[firstChildIndex].top;
      const budget = height - rowTop - layout.bottom;
      const childFullHeight = fullHeight - (layout.children[rowStart]?.top || 0) - layout.bottom;
      const results = row.map((child, offset) => split(clone(child), budget, probeLayout.children[firstChildIndex + offset].width,
        Math.max(budget, childFullHeight), childAncestors, depth + 1));
      if (results.some((result) => result.head)) {
        results.forEach((result, offset) => {
          const empty = clone(row[offset], false);
          empty.removeAttribute("id");
          empty.removeAttribute("data-paper-anchor");
          empty.dataset.paperEmpty = "true";
          head.append(result.head || clone(empty));
          if (results.some((part) => part.tail)) tail.append(result.tail || empty);
        });
      } else {
        row.forEach((child) => tail.append(clone(child)));
      }
      children.slice(index).forEach((child) => tail.append(clone(child)));
      // A section title must not be stranded at the foot of a page.
      while (head.lastElementChild && heading(head.lastElementChild)) tail.prepend(head.lastElementChild);
      if (!head.textContent?.trim() && !head.querySelector("img,svg")) return { head: null, tail: node };
      if (inspect(head, availableWidth, ancestors).height > height + 0.5) return { head: null, tail: node };
      return { head, tail: tail.childNodes.length ? tail : null };
    }
    return { head, tail: null };
  }

  const queue = Array.from(source.children).map((node) => clone(node as HTMLElement));
  const pages: ResumePaperPage[] = [];
  let content: HTMLElement[] = [];
  let used = 0;
  let safety = 0;
  const finish = () => {
    pages.push({ content, location: content[0]?.querySelector<HTMLElement>("[data-preview-target]")?.dataset.previewTarget || content[0]?.dataset.paperAnchor || "" });
    content = []; used = 0;
  };
  while (queue.length) {
    if (++safety > 2000) throw new Error("This resume exceeds the supported pagination limit.");
    const current = queue.shift()!;
    const gap = content.length ? pageGap : 0;
    const result = split(current, capacity - used - gap, width, capacity);
    if (!result.head) {
      if (!content.length) throw new Error("A resume element cannot fit on an A4 page. Reduce its image or text size.");
      finish(); queue.unshift(current); continue;
    }
    content.push(result.head);
    used += gap + inspect(result.head, width).height;
    if (result.tail) { queue.unshift(result.tail); finish(); }
  }
  if (content.length || !pages.length) finish();
  measuringHost.replaceChildren();
  return pages;
}
