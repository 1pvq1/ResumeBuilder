# Project Architecture

This document describes the implemented repository structure and runtime architecture of the current platform as of August 23, 2026.

## Documentation File Structure

This is the documentation layout used for the project:

```text
docs/
├─ project-architecture.md
├─ architecture-modernization-plan.md
├─ portfolio-showcase-design-plan.md
├─ homepage-concepts/
│  ├─ README.md
│  └─ prompts.md
└─ cyberpunk-component-atlas/
   ├─ README.md
   ├─ design-specs.md
   └─ _legacy/
```

## Repository File Structure

This is the curated engineering-facing file tree for the active codebase:

```text
ResumeBuilder/
├─ readme.md
├─ docs/
│  ├─ project-architecture.md
│  ├─ architecture-modernization-plan.md
│  ├─ portfolio-showcase-design-plan.md
│  ├─ homepage-concepts/
│  └─ cyberpunk-component-atlas/
├─ resume-react/
│  ├─ package.json
│  ├─ public/
│  ├─ scripts/
│  ├─ src/
│  │  ├─ app/
│  │  │  ├─ bootstrap/
│  │  │  ├─ identity/
│  │  │  ├─ preferences/
│  │  │  ├─ routing/
│  │  │  ├─ shell/
│  │  │  └─ workspace/
│  │  ├─ content/
│  │  │  ├─ blog/
│  │  │  ├─ portfolio/
│  │  │  ├─ resumes/
│  │  │  ├─ showcase/
│  │  │  └─ site/
│  │  ├─ domain/
│  │  │  ├─ platform/
│  │  │  ├─ portfolio/
│  │  │  ├─ resume/
│  │  │  └─ showcase/
│  │  ├─ features/
│  │  │  ├─ blog/
│  │  │  ├─ home/
│  │  │  ├─ lab/
│  │  │  ├─ portfolio/
│  │  │  ├─ resume/
│  │  │  └─ showcase/
│  │  ├─ platform/
│  │  │  ├─ preferences/
│  │  │  └─ workspace/
│  │  ├─ shared/
│  │  │  ├─ lib/
│  │  │  ├─ styles/
│  │  │  └─ ui/
│  │  └─ tests/
│  ├─ README.md
│  ├─ tsconfig.app.json
│  └─ vite.config.ts
├─ visual-tests/
├─ playwright.config.ts
└─ package.json
```

## What Each Top-Level Area Owns

| Path | Ownership |
| --- | --- |
| `docs/` | product docs, concept references, architecture docs, generated design assets |
| `resume-react/src/app` | app bootstrap, shell, routing, runtime composition, preferences integration |
| `resume-react/src/content` | bundled seed and template content for site, blog, portfolio, resumes, showcase |
| `resume-react/src/domain` | bounded contracts and platform data models |
| `resume-react/src/features` | user-facing feature modules and their application/presentation/infrastructure logic |
| `resume-react/src/platform` | app-wide platform state abstractions reused across features |
| `resume-react/src/shared` | styling foundations, reusable UI primitives, and shared helpers |
| `resume-react/src/tests` | architecture, content, and feature-level test coverage |
| `visual-tests/` | Playwright-based visual and interaction checks |

## Diagram Strategy

To document the project the way senior engineers and designers usually need it, the diagrams are split by intent:

- `flowchart`: for system structure, routes, and workflow logic
- `sequenceDiagram`: for runtime initialization and cross-module interactions
- `stateDiagram`: for feature state transitions and public versus edit-mode behavior
- `erDiagram`: for content relationships and ownership boundaries

## Architecture Overview

```mermaid
flowchart TB
    App["App Entry"] --> Bootstrap["Bootstrap Composition"]
    Bootstrap --> Providers["Platform Providers"]
    Providers --> Shell["Platform Shell"]
    Shell --> Routes["Lazy Route Tree"]

    subgraph RuntimeModules["Runtime Modules"]
        BlogModule["BlogModule"]
        PortfolioModule["PortfolioModule"]
        ShowcaseModule["ShowcaseModule"]
    end

    Routes --> RuntimeModules

    subgraph Features["Feature Surfaces"]
        Home["Home"]
        Resume["Resume"]
        Blog["Blog"]
        Portfolio["Portfolio"]
        Showcase["Showcase"]
        Lab["Cyberpunk Lab"]
    end

    Routes --> Home
    Routes --> Resume
    Routes --> Blog
    Routes --> Portfolio
    Routes --> Showcase
    Routes --> Lab

    subgraph Content["Bundled Content"]
        SiteContent["site"]
        ResumeContent["resumes"]
        BlogContent["blog"]
        PortfolioContent["portfolio"]
        ShowcaseContent["showcase"]
    end

    Home --> SiteContent
    Resume --> ResumeContent
    BlogModule --> BlogContent
    PortfolioModule --> PortfolioContent
    ShowcaseModule --> ShowcaseContent

    subgraph Shared["Shared Platform Layer"]
        Preferences["Preferences"]
        Workspace["Workspace / Sync / Readiness"]
        SharedUi["Shared UI + Styles"]
    end

    Home --> SharedUi
    Resume --> SharedUi
    Blog --> SharedUi
    Portfolio --> SharedUi
    Showcase --> SharedUi
    Providers --> Preferences
    Providers --> Workspace
    Workspace --> Portfolio
    Workspace --> Showcase
```

## Layered Responsibility Model

```mermaid
flowchart LR
    Content["Content Seeds / Templates"] --> Domain["Domain Contracts"]
    Domain --> Application["Application Services"]
    Application --> Presentation["Routes / Views / Providers"]
    Presentation --> Shell["Platform Shell"]
    Shell --> User["User"]

    Infrastructure["Official Loaders / Storage / Repositories"] --> Application
    Shared["Shared UI / Styles / Utilities"] --> Presentation
    Platform["Preferences / Workspace / Notifications"] --> Presentation
```

## Runtime Provider Composition

Only cross-feature platform providers are eager. Feature content providers and runtimes are mounted by lazy route-family boundaries and publish cached catalog summaries back to the workspace.

```mermaid
flowchart TB
    Root["AppProviders"] --> Prefs["AppPreferencesProvider"]
    Prefs --> WorkspaceProvider["PlatformWorkspaceProvider"]
    WorkspaceProvider --> Shell["Platform Shell"]
    Shell --> LazyRoutes["Lazy Route Boundaries"]
    LazyRoutes --> FeatureProviders["Feature Runtime + Content Provider"]
    FeatureProviders --> Screens["Feature Screens"]
    FeatureProviders --> Catalog["Cached Workspace Catalog"]
    Catalog --> WorkspaceProvider
```

## App Startup Sequence

```mermaid
sequenceDiagram
    participant Browser
    participant App
    participant Providers as AppProviders
    participant Routes as AppRoutes
    participant Shell as PlatformShell
    participant Feature as Lazy Feature Boundary

    Browser->>App: load root app
    App->>Providers: mount provider tree
    Providers->>Providers: hydrate preferences
    Providers->>Providers: hydrate cached workspace state
    App->>Routes: mount lazy routes
    Routes->>Shell: render shared shell
    Routes->>Feature: load requested route family
    Feature->>Feature: construct feature runtime and content source
    Shell->>Browser: show selected module view
```

## Route Map

The route tree currently implemented under the shared shell:

```mermaid
flowchart TB
    Root["/"] --> Home["Home Route"]
    Root --> ResumeIndex["/resume"]
    Root --> ResumeCreate["/resume/new"]
    Root --> ResumeDoc["/resume/my/:resumeId"]
    Root --> ResumeEdit["/resume/my/:resumeId/edit"]
    Root --> ResumeDocPrint["/resume/my/:resumeId/print"]
    Root --> ResumeTemplate["/resume/:profileId"]
    Root --> ResumeTemplatePrint["/resume/:profileId/print"]
    Root --> BlogIndex["/blog"]
    Root --> BlogManage["/blog/manage"]
    Root --> BlogCreate["/blog/manage/new"]
    Root --> BlogEdit["/blog/manage/:postId/edit"]
    Root --> BlogPost["/blog/:slug"]
    Root --> PortfolioIndex["/portfolio"]
    Root --> PortfolioProject["/portfolio/:slug"]
    Root --> ShowcaseIndex["/showcase"]
    Root --> ShowcaseCollection["/showcase/:collectionSlug"]
    Root --> Lab["/lab/cyberpunk"]
```

## Module Navigation Model

```mermaid
flowchart LR
    Primary["Primary Nav"] --> Home["Home"]
    Primary --> Resume["Resume"]
    Primary --> Blog["Blog"]

    Featured["Featured Nav"] --> Portfolio["Portfolio"]
    Featured --> Showcase["Showcase"]

    Home --> Portfolio
    Home --> Blog
    Home --> Resume
    Portfolio --> Showcase
    Showcase --> Portfolio
```

## Content Ownership And Relationships

This reflects the intended source-of-truth boundaries now visible in the code:

```mermaid
erDiagram
    SITE_PROFILE ||--o{ HOME_PAGE : powers
    RESUME_DOCUMENT ||--o{ PORTFOLIO_DRAFT : seeds
    RESUME_DOCUMENT ||--o{ SHOWCASE_DRAFT : seeds
    PORTFOLIO_PROJECT ||--o{ SHOWCASE_STORY : supports
    SHOWCASE_COLLECTION ||--o{ SHOWCASE_STORY : groups
    BLOG_POST ||--o{ PORTFOLIO_PROJECT : enriches
    RESUME_PROFILE ||--o{ PORTFOLIO_PROJECT : recommends
```

## Home Page Composition

The homepage is a cross-module surface rather than a standalone content silo.

```mermaid
flowchart TB
    Home["HomePage"] --> Identity["Identity Hero"]
    Home --> Metrics["Signal Metrics"]
    Home --> FeaturedProjects["Featured Projects"]
    Home --> ResumeProfiles["Resume Profiles"]
    Home --> RecentPosts["Recent Notes"]
    Home --> Contact["Contact"]

    FeaturedProjects --> Portfolio["Portfolio Content"]
    ResumeProfiles --> Resume["Resume Content"]
    RecentPosts --> Blog["Blog Content"]
    Contact --> SiteProfile["Site Profile"]
```

## Resume Authoring And Publishing Flow

```mermaid
flowchart TB
    Workspace["Resume Workspace"] --> Create["Create or open draft"]
    Create --> Edit["Edit resume document"]
    Edit --> View["Preview viewer route"]
    View --> Print["Print route"]
    Edit --> Sync["Generate sync suggestions"]
    Sync --> PortfolioSeed["Seed portfolio draft"]
    Sync --> ShowcaseSeed["Seed showcase draft"]
```

## Resume To Portfolio And Showcase Sync

The workspace layer turns structured resume entries into reusable downstream suggestions.

```mermaid
flowchart LR
    ResumeDoc["Resume Document"] --> Projects["Project Entries"]
    ResumeDoc --> Experience["Experience Entries"]

    Projects --> PortfolioSuggestion["Portfolio Suggestions"]
    Projects --> ShowcaseSuggestion["Showcase Suggestions"]
    Experience --> ShowcaseSuggestion

    PortfolioSuggestion --> PortfolioDraft["Portfolio Draft"]
    ShowcaseSuggestion --> ShowcaseDraft["Showcase Draft"]

    PortfolioDraft --> PortfolioPublish["Official Portfolio Source"]
    ShowcaseDraft --> ShowcasePublish["Official Showcase Source"]
```

## Blog Content Flow

```mermaid
flowchart TB
    Templates["Bundled Markdown Templates"] --> Editor["Blog Editor"]
    Editor --> Parser["Markdown Parser + Policy"]
    Parser --> LocalRepo["Local Storage Repository"]
    OfficialSource["Official Blog Manifest"] --> OfficialLoader["Official Loader"]
    OfficialLoader --> OfficialRepo["Official Repository"]
    LocalRepo --> Composite["Composite Repository"]
    OfficialRepo --> Composite
    Composite --> BlogQueries["Blog Query Service"]
    Composite --> BlogCommands["Blog Command Service"]
    BlogQueries --> BlogViews["Public Blog Views"]
    BlogCommands --> ManageViews["Management / Authoring Views"]
```

## Portfolio And Showcase Relationship

`Portfolio` is the structured project catalog. `Showcase` is the editorial case-study layer that depends on project records.

```mermaid
flowchart LR
    Portfolio["Portfolio Project Record"] --> Summary["Summary / Tech / Challenges / Artifacts"]
    Portfolio --> Links["Blog / Resume / External Links"]
    Portfolio --> Showcase["Showcase Story"]
    Showcase --> Collection["Showcase Collection"]
    Showcase --> Narrative["Hook / Angle / Highlights"]
    Narrative --> PublicSurface["Narrative Public Surface"]
    Summary --> CatalogSurface["Catalog Public Surface"]
```

## Public Versus Edit-Mode Behavior

This state model is especially important for `portfolio` and `showcase`, where template previews and draft visibility differ by mode.

```mermaid
stateDiagram-v2
    [*] --> PublicMode
    PublicMode --> EditMode: enable edit mode
    EditMode --> PublicMode: disable edit mode

    state PublicMode {
        [*] --> PublishedOnly
        PublishedOnly --> LoadingPublished: fetch official content
        LoadingPublished --> PublishedOnly: success
        LoadingPublished --> PublishedError: failure
        PublishedError --> PublishedOnly: retry
    }

    state EditMode {
        [*] --> PublishedAndTemplates
        PublishedAndTemplates --> DraftAware
        DraftAware --> SyncAware
    }
```

## Content Source State Machine

```mermaid
stateDiagram-v2
    [*] --> idle
    idle --> loading: start load
    loading --> ready: official content loaded
    loading --> error: load failed
    ready --> loading: reload
    error --> loading: retry
```

## Preferences And Theme Flow

```mermaid
flowchart LR
    Controls["Settings Panel / Controls"] --> PrefStore["Preference Store"]
    PrefStore --> Provider["AppPreferencesProvider"]
    Provider --> ThemeScope["Theme Scope"]
    Provider --> FeatureFlags["Edit Mode / Content Source Flags"]
    ThemeScope --> Shell["Platform Shell"]
    ThemeScope --> Features["Feature Pages"]
    FeatureFlags --> Portfolio["Portfolio Preview Logic"]
    FeatureFlags --> Showcase["Showcase Preview Logic"]
    FeatureFlags --> Home["Home Edit Controls"]
```

## Workspace Readiness Flow

```mermaid
flowchart TB
    Inputs["Resume docs + Blog posts + Portfolio content + Showcase content + Sync snapshot"] --> Readiness["buildModuleReadinessState"]
    Readiness --> Issues["Per-module issues"]
    Readiness --> Levels["Authoring / publishing readiness"]
    Readiness --> Notifications["Notification items"]
    Notifications --> UtilityDock["Utility dock / workspace surfaces"]
```

## Design-System Slice In The Repo

The cyberpunk visual work is not only page CSS. It also exists as reusable UI primitives and style tokens.

```mermaid
flowchart TB
    Tokens["Theme Tokens"] --> Components["Shared Component CSS"]
    Components --> Primitives["Neutral UI Primitives"]
    Primitives --> ThemeAttributes["Theme data attributes"]
    ThemeAttributes --> CyberpunkCSS["Cyberpunk family overrides"]
    CyberpunkCSS --> Home["Home visual system"]
    CyberpunkCSS --> Lab["Cyberpunk lab"]
    CyberpunkCSS --> Docs["Component atlas docs"]
```

## Suggested Reading Order

If you are onboarding a new engineer or designer, this reading order is the most efficient:

1. `readme.md`
2. `docs/project-architecture.md`
3. `resume-react/src/app/routing/AppRoutes.tsx`
4. `resume-react/src/app/bootstrap/AppProviders.tsx`
5. one route-family runtime such as `resume-react/src/features/blog/application/blogRuntime.ts`
6. `resume-react/src/app/workspace/contentSync.ts`
7. one feature module at a time under `resume-react/src/features/*`

## Practical Maintenance Rules

- Keep `content/` as the source of bundled seeds and templates.
- Keep `domain/` focused on contracts and stable model boundaries.
- Keep `features/` responsible for user-facing application behavior.
- Keep `shared/` free of feature-specific business rules.
- Keep new docs diagrams aligned with actual route and provider files, not aspirational plans.
- Track planned architecture and CSS migrations in `docs/architecture-modernization-plan.md`; keep this document focused on implemented structure.

## Modernization Roadmap

The phased architecture, loading, state, UI, and CSS modernization work is recorded in [Architecture Modernization Plan](architecture-modernization-plan.md). That document is the source of truth for migration status, acceptance metrics, and dated follow-up notes.
