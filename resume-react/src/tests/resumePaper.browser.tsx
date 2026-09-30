// Run with Vite at /src/tests/resumePaper.browser.html. Uses real browser line measurements.
import { paginateResume } from "../features/resume/paper/paginateResume";
import { clonePaperContent, RESUME_PAPER } from "../features/resume/paper/resumePaper";
import "../features/resume/paper/resume-paper.page.css";

const fixture = document.querySelector<HTMLDivElement>("#fixture")!;
const results = document.querySelector<HTMLPreElement>("#results")!;
const css = document.createElement("style");
css.textContent = `#fixture { --resume-section-gap:20px; font:16px/1.6 Arial; }
  #fixture * { box-sizing:border-box; } #fixture section { padding:20px; border:1px solid; gap:16px; }
  #fixture h2,#fixture h3,#fixture p {margin:0} #fixture article {padding:12px; border:1px solid; display:grid; gap:12px}
  #fixture .p-resume-about__summary,#fixture .p-resume-about__details {display:grid;gap:16px}
  #fixture .p-resume-collection__items {gap:16px} #fixture li {margin-bottom:10px}`;
document.head.append(css);
function element(tag: string, text = "", className = "") {
  const node = document.createElement(tag); node.textContent = text; node.className = className; return node;
}
function prose(words: number) { return Array.from({ length: words }, (_, i) => `word${i}`).join(" "); }
function section(...children: HTMLElement[]) {
  const node = element("section", "", "p-resume-section"); node.append(element("h2", "Section title"), ...children); return node;
}
function about() {
  const layout = element("div", "", "p-resume-about__layout");
  const left = element("div", "", "p-resume-about__summary");
  const right = element("div", "", "p-resume-about__details");
  left.append(element("h3", "Biography"), element("p", prose(1500)));
  right.append(element("p", "Contact stays on the right."));
  layout.append(left, right); return section(layout);
}
function collection(mode: string) {
  const container = element("div", "", `p-resume-collection p-resume-collection--${mode}`);
  const items = element("div", "", "p-resume-collection__items");
  for (let i = 0; i < 5; i++) {
    const record = element("article"); record.append(element("h3", `Record ${i}`), element("p", prose(i === 2 ? 1200 : 70)));
    items.append(record);
  }
  container.append(items); return section(container);
}
function adaptive() {
  const root = collection("adaptive");
  const items = root.querySelector(".p-resume-collection__items")!;
  const cards = Array.from(items.children);
  const top = element("div", "", "p-resume-collection__adaptive-top");
  const support = element("div", "", "p-resume-collection__adaptive-support");
  const remainder = element("div", "", "p-resume-collection__adaptive-remainder");
  support.append(cards[0], cards[1]); top.append(cards[2], support);
  remainder.append(cards[3], cards[4]); items.replaceWith(top, remainder);
  return root;
}
const cases: [string, () => HTMLElement][] = [
  ["long paragraph", () => section(element("p", prose(2200)))],
  ["unbroken text", () => { const p = element("p", "x".repeat(12000)); p.style.overflowWrap = "anywhere"; return section(p); }],
  ["oversized bullet", () => { const ul = element("ul"); ul.append(element("li", prose(1600)), element("li", "Final bullet")); return section(ul); }],
  ["parallel About continuation", about],
  ["adaptive parallel continuation", adaptive],
  ["inline markup", () => { const p = element("p", prose(900)); p.append(element("strong", prose(900)), element("a", " linked ending")); return section(p); }],
  ...["vertical", "horizontal", "grid"].map((mode): [string, () => HTMLElement] => [mode, () => collection(mode)]),
  ["short records and heading", () => collection("vertical")],
];
document.querySelector("#run")!.addEventListener("click", () => {
  const report: string[] = [];
  for (const [name, build] of cases) {
    fixture.replaceChildren();
    const source = element("div", "", "resume-paper-flow");
    const host = element("div", "", "resume-paper-flow");
    const input = build();
    const textBlocks = Array.from(input.querySelectorAll<HTMLElement>("h2,h3,p,li"));
    textBlocks.forEach((block, index) => { block.dataset.testText = String(index); });
    input.dataset.paperAnchor = "test-section";
    source.append(input); fixture.append(source, host);
    try {
      const pages = paginateResume(source, host);
      if (pages.flatMap((page) => page.content).filter((node) => node.dataset.paperAnchor === "test-section").length !== 1) throw new Error("Section anchor duplicated or missing");
      for (const block of textBlocks) {
        const fragments = pages.flatMap((page) => page.content.flatMap((node) => Array.from(node.querySelectorAll(`[data-test-text="${block.dataset.testText}"]`))));
        if (fragments.map((part) => part.textContent).join("") !== block.textContent) throw new Error(`Text lost, duplicated, or reordered in block ${block.dataset.testText}`);
      }
      const max = (RESUME_PAPER.height - RESUME_PAPER.top - RESUME_PAPER.bottom) * RESUME_PAPER.pixelsPerMm;
      for (const page of pages) {
        const flow = element("div", "", "resume-paper-flow"); flow.append(...clonePaperContent(page.content)); fixture.append(flow);
        const destination = flow.querySelector<HTMLAnchorElement>("#test-section.resume-paper-destination");
        if (page.content.some((node) => node.dataset.paperAnchor === "test-section") && destination?.name !== "test-section") throw new Error("Named PDF destination missing");
        if (flow.getBoundingClientRect().height > max + 1) throw new Error(`Overflow: ${flow.getBoundingClientRect().height} > ${max}`);
        if (flow.lastElementChild?.lastElementChild?.matches("h2,h3")) throw new Error("Orphan heading");
        flow.remove();
      }
      const repeated = paginateResume(source, host);
      if (pages.length !== repeated.length) throw new Error("Nondeterministic page count");
      report.push(`PASS ${name}: ${pages.length} pages; text conserved, no overflow`);
    } catch (error) { report.push(`FAIL ${name}: ${error instanceof Error ? error.message : error}`); }
  }
  fixture.replaceChildren();
  results.textContent = report.join("\n");
});
