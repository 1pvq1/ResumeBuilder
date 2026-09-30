# `resume-react`

This folder contains the main React application for the `ResumeBuilder` platform.

## What Lives Here

```text
resume-react/
├─ public/
├─ scripts/
├─ src/
│  ├─ app/
│  ├─ content/
│  ├─ domain/
│  ├─ features/
│  ├─ platform/
│  ├─ shared/
│  └─ tests/
├─ package.json
├─ tsconfig.app.json
├─ tsconfig.test.json
└─ vite.config.ts
```

## App Architecture

```mermaid
flowchart LR
    App["App"] --> Bootstrap["Bootstrap Runtime"]
    Bootstrap --> Providers["App Providers"]
    Providers --> Shell["Platform Shell"]
    Shell --> Routes["Feature Routes"]
    Routes --> Home["Home"]
    Routes --> Resume["Resume"]
    Routes --> Blog["Blog"]
    Routes --> Portfolio["Portfolio"]
    Routes --> Showcase["Showcase"]
    Routes --> Lab["Cyberpunk Lab"]
```

## Core Source Areas

| Path | Purpose |
| --- | --- |
| `src/app` | bootstrap, routing, shell, module manifest, preferences, workspace |
| `src/content` | bundled templates, seed content, site profile content |
| `src/domain` | stable contracts for platform, resume, portfolio, showcase |
| `src/features` | feature-specific application, infrastructure, routes, and views |
| `src/platform` | lower-level platform stores and providers |
| `src/shared` | common UI primitives, wrappers, styles, tokens |
| `src/tests` | TypeScript-based tests for architecture, content, and feature behavior |

## Module Summary

- `home`: landing hub aggregating resume, portfolio, blog, and contact signals
- `resume`: template viewing, shared document authoring, editing, and printing
- `blog`: shared authoring plus official-content loading
- `portfolio`: structured project catalog and project detail pages
- `showcase`: editorial collections and case-study narratives tied to portfolio projects
- `lab`: design and interaction exploration surface for cyberpunk-specific components

## Commands

```bash
npm install
npm run dev
npm run build
npm run test
npm run lint
```

`npm run dev` starts Vite and the local Node API together. The API stores edited
content in the project root's `.resume-builder-data/content-store.v1.json` by
default. That directory is excluded from Git. Firefox, Chrome, and other local
browsers see the same drafts when they use this server. Legacy browser data is
offered for automatic migration on first use and remains in the browser as a
recovery copy.

In **Settings → Content**, select **Private** or **Git-tracked** storage and a
project-relative directory. Changing directories copies and verifies the data
before switching. Git-tracked mode makes local commits of only the content file
after 60 seconds without changes and after a browser handoff; it never pushes.

Resume and blog editors show installed-browser handoff actions. The original
editor becomes read-only after the other browser claims the page, and resumes
with the latest saved revision when that page closes. If a browser crashes, the
lease expires automatically. The same controls appear only in development Edit
mode for blog authoring; production's Edit mode restriction remains in place.

## Linked PDF downloads

The Node server provides **Download PDF** for saved, editable resumes. It uses the
same A4 print layout as the browser preview and bundles a pinned Playwright
Chromium version so internal section links remain active in the downloaded PDF.

On each deployment host, run `npm ci`, `npm run setup:pdf`, and `npm run build`
before `npm start`. Chromium and its system libraries must be available to the
server process. `GET /api/resume/pdf/status` reports availability; when it is
unavailable, the print preview still offers the browser's **Print** action.
The exporter accepts up to 2 MB of resume data and up to 20 rendered pages.

Set `PDF_RENDER_BASE_URL` if the server's local render origin differs from its
default `http://127.0.0.1:8787`. The development command sets it to Vite's
active origin. The renderer permits only that origin and
embedded `data:` or `blob:` resources. Upload remote images into the resume
before downloading a PDF.

## Related Docs

- [Root overview](../readme.md)
- [Architecture diagrams](../docs/project-architecture.md)
- [Architecture and CSS modernization roadmap](../docs/architecture-modernization-plan.md)
- [Portfolio and showcase product plan](../docs/portfolio-showcase-design-plan.md)
