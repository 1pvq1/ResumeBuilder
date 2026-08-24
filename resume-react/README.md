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
- `resume`: template viewing, local document authoring, editing, and printing
- `blog`: local authoring plus official-content loading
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

## Related Docs

- [Root overview](../readme.md)
- [Architecture diagrams](../docs/project-architecture.md)
- [Architecture and CSS modernization roadmap](../docs/architecture-modernization-plan.md)
- [Portfolio and showcase product plan](../docs/portfolio-showcase-design-plan.md)
