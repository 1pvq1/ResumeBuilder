# Interactive Resume And Personal Platform

`ResumeBuilder` is no longer just a printable resume project. The current codebase is a multi-module personal platform built around:

- resume authoring and printable resume views
- a homepage that acts as the platform hub
- blog authoring and public reading flows
- a structured portfolio module
- a narrative showcase module
- theme, preference, and workspace tooling

The main application lives in `resume-react/`. Root-level scripts are reserved for visual testing and repo-level tooling.

## Repository Map

```text
ResumeBuilder/
├─ readme.md
├─ docs/
│  ├─ project-architecture.md
│  ├─ portfolio-showcase-design-plan.md
│  ├─ homepage-concepts/
│  └─ cyberpunk-component-atlas/
├─ resume-react/
│  ├─ package.json
│  ├─ src/
│  │  ├─ app/
│  │  ├─ content/
│  │  ├─ domain/
│  │  ├─ features/
│  │  ├─ platform/
│  │  ├─ shared/
│  │  └─ tests/
│  └─ public/
├─ visual-tests/
└─ playwright.config.ts
```

## Platform Modules

```mermaid
flowchart LR
    Home["Home"] --> Resume["Resume"]
    Home --> Blog["Blog"]
    Home --> Portfolio["Portfolio"]
    Home --> Showcase["Showcase"]
    Resume --> Sync["Content Sync"]
    Sync --> Portfolio
    Sync --> Showcase
    Blog --> Home
    Portfolio --> Showcase
```

## Current Scope

| Area | Purpose | Current shape |
| --- | --- | --- |
| `home` | Platform landing hub | Intro, featured work, resume profiles, recent writing, contact |
| `resume` | Authoring + viewing + printing | Template viewers, local drafts, editor, print routes |
| `blog` | Writing system | Official content loading, local authoring, management routes |
| `portfolio` | Structured project catalog | Index, detail pages, official/template content source support |
| `showcase` | Narrative case-study layer | Collections, highlighted stories, portfolio cross-links |
| `preferences` | Presentation/runtime controls | Theme, edit mode, content-source, and UI preferences |
| `workspace` | Cross-module coordination | Sync suggestions, readiness, notifications |

## Architecture Docs

- [Project architecture and Mermaid diagrams](docs/project-architecture.md)
- [Architecture and CSS modernization roadmap](docs/architecture-modernization-plan.md)
- [Portfolio and showcase design plan](docs/portfolio-showcase-design-plan.md)
- [Homepage concept references](docs/homepage-concepts/README.md)
- [Cyberpunk UI component atlas](docs/cyberpunk-component-atlas/README.md)

## Runtime Composition

The runtime is feature-driven rather than page-driven:

- `createPlatformRuntime()` wires `blog`, `portfolio`, and `showcase` modules.
- `AppProviders` layers preferences, content-source providers, and workspace state.
- `AppRoutes` lazy-loads module entry routes under a shared `PlatformShell`.

For the full route map, provider graph, sync flows, and content-model diagrams, see [docs/project-architecture.md](docs/project-architecture.md).

## Development

### App

```bash
cd resume-react
npm install
npm run dev
```

### App test suite

```bash
cd resume-react
npm test
```

### Visual tests

```bash
npm install
npm run visual:test
```

### Resume translation

The resume language control creates linked English and Chinese drafts. Automatic translation needs Node 22.22 or newer and a Chat Completions-compatible provider. Set `TRANSLATION_API_URL` to the full chat completions endpoint, plus `TRANSLATION_MODEL` and `TRANSLATION_API_KEY` on the server. The key is never sent to the browser.

For local development, run `npm run dev:server` and `npm run dev` from `resume-react/` in separate terminals; Vite proxies `/api` to the Node server. For production, run `npm run build` and `npm start`. Set `HOST` and `PORT` for the deployment host as needed. The translation action reports an unavailable-service error until provider variables are configured. The server limits translation requests to 30 per client IP per minute.

## Notes

- The old `resume-react/README.md` Vite template has been replaced with an app-specific guide.
- `docs/project-architecture.md` is the source of truth for structure diagrams and engineering-facing documentation.
