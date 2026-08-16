# Portfolio And Showcase Design Plan

## Reviewed Project Context

This document started as a forward-looking product and architecture plan. It is now retained as a boundary and direction document and should be read alongside `docs/project-architecture.md`.

Current implementation review was based on:

- `resume-react/src/app/routes.tsx`
- `resume-react/src/app/routeManifest.ts`
- `resume-react/src/features/home/HomePage.tsx`
- `resume-react/src/features/portfolio/PortfolioPage.tsx`
- `resume-react/src/content/portfolio/index.ts`
- `resume-react/src/content/portfolio/projects.ts`
- `resume-react/src/features/blog/*`
- `resume-react/src/features/resume/*`

Observed state:

- `resume`, `blog`, `home`, `portfolio`, and `showcase` all exist as routed product modules.
- `portfolio` now has both index and detail routes, plus application and infrastructure layers.
- `showcase` now exists as a real content module with collections, story cards, and cross-links back to portfolio.
- The homepage already surfaces portfolio and blog signals and acts as the platform hub.
- The platform identity is broader than a resume tool: it is a personal developer platform with resume, writing, project catalog, and narrative showcase surfaces.

## Core Decision

`Portfolio` and `Showcase` should not be two names for the same thing.

- `Portfolio` is the structured project catalog.
- `Showcase` is the curated storytelling layer.

This boundary keeps each module useful and prevents duplicate pages with slightly different card layouts.

## Module Boundaries

### Portfolio

Purpose:

- Be the complete library of projects.
- Help a visitor scan breadth, technologies, domains, and execution history.
- Provide reliable factual project records that other modules can reuse.

Content owned by Portfolio:

- Canonical project metadata
- Project taxonomy: domain, role, status, platform, team size, confidentiality level
- Tech stack
- Timeframe
- Summary
- Responsibilities
- Challenges
- Outcomes and metrics
- External links
- Media gallery
- Related blog posts

User questions Portfolio should answer:

- What has this person built?
- In which domains and stacks?
- How broad and how recent is the work?
- Which projects are relevant to my hiring or collaboration context?

Portfolio should not own:

- Cross-project narrative curation
- Hero campaigns
- Platform-wide storytelling
- “Best of” editorial sequences

### Showcase

Purpose:

- Present a small number of hand-picked stories with stronger narrative framing.
- Connect projects to outcomes, writing, and resume strengths.
- Act as the platform’s “featured work” surface.

Content owned by Showcase:

- Curated selections
- Ordering and editorial grouping
- Story arcs
- Highlight statements
- Cross-links into Portfolio, Blog, and Resume
- Optional thematic collections such as “Security Systems”, “Developer Tooling”, or “Cross-Platform Apps”

User questions Showcase should answer:

- What are the strongest examples of this person’s work?
- Why do these projects matter?
- What kind of engineer is this person when viewed through outcomes, not only lists?
- Where should I go next for more evidence?

Showcase should not own:

- The full project catalog
- Raw canonical project records
- Per-project source-of-truth metadata

## Information Architecture

### Portfolio IA

Recommended route shape:

- `/portfolio` for the project index
- `/portfolio/:slug` for project detail

Recommended sections on `/portfolio`:

- Hero with positioning and filtering entry points
- Filter and sort toolbar
- Project grid or list
- Optional grouped views by domain or year

Recommended sections on `/portfolio/:slug`:

- Project hero
- Context and problem
- Role and scope
- System architecture or execution notes
- Contributions
- Challenges and tradeoffs
- Outcomes
- Media or artifact gallery
- Related writing
- Next or related projects

### Showcase IA

Recommended route shape:

- `/showcase` for the editorial landing page
- Optional `/showcase/:collectionSlug` only if themed collections become necessary

Recommended sections on `/showcase`:

- Hero with a strong positioning statement
- 3 to 6 featured stories
- Outcome strips or capability bands
- “Read the technical write-up” links into Blog
- “View full project record” links into Portfolio
- “See relevant resume profile” links into Resume

Showcase must stay intentionally smaller than Portfolio. A good default is one landing page plus optional collections later, not another full project browser.

## Content Model Strategy

Portfolio should remain the source of truth. Showcase should consume it.

Recommended `PortfolioProject` expansion:

- `id`, `slug`, `title`, `subtitle`, `summary`
- `status`
- `featured`
- `visibility`
- `startedAt`, `endedAt`
- `role`
- `teamType`
- `domainTags`
- `platformTags`
- `techStack`
- `problem`
- `contributions`
- `challenges`
- `outcomes`
- `metrics`
- `artifacts`
- `links`
- `relatedPostSlugs`
- `recommendedResumeProfileIds`

Recommended `ShowcaseStory` model:

- `id`, `slug`, `title`
- `eyebrow`
- `hook`
- `projectSlug`
- `angle`
- `highlightPoints`
- `ctaLabel`
- `relatedPostSlugs`
- `relatedResumeProfileIds`
- `collectionId`
- `sortOrder`

Rule:

- Showcase may add editorial framing.
- Showcase may not fork project facts already owned by Portfolio.

## UX Direction

### Portfolio Enhancements

Portfolio should move from “static project cards” to “navigable work archive”.

Recommended upgrades:

- Add project detail pages
- Add filters for domain, stack, platform, and status
- Add sort options such as recent, impact, or category
- Add visual hierarchy for outcomes, not only descriptions
- Add media previews instead of empty `images` arrays in the data model
- Add related content links into Blog and Resume
- Add a featured rail reused by Home and Showcase

Presentation tone:

- Factual
- Scannable
- Dense enough for hiring review
- Lower on editorial drama

### Showcase Module

Showcase should feel more deliberate and more selective than Portfolio.

Recommended UX traits:

- Fewer cards, more narrative blocks
- Stronger hero and sectional pacing
- Larger visuals
- More outcome-first copy
- Cross-module CTAs
- Theme-aware but premium in all four themes

Presentation tone:

- Curated
- Confident
- Outcome-led
- Memorable

## Architecture Recommendation

The implemented direction is already moving toward this structure and should continue to reinforce the same boundary.

Recommended structure:

- `src/features/portfolio/domain`
- `src/features/portfolio/application`
- `src/features/portfolio/presentation`
- `src/features/portfolio/routes`
- `src/content/portfolio`

Recommended module responsibilities:

- `content/portfolio`: seed content and adapters
- `features/portfolio/domain`: project types, filter rules, derived metadata
- `features/portfolio/application`: query service for listing, filtering, and lookup
- `features/portfolio/presentation`: views and components
- `features/portfolio/routes`: route entry points

Recommended Showcase structure:

- `src/features/showcase/presentation`
- `src/features/showcase/routes`
- `src/content/showcase`

Showcase should depend on Portfolio and other read models, not the other way around.

## Implementation Phases

### Phase 1: Strengthen Portfolio Data

Status: partially implemented

- Replace the legacy `IPortfolioItem` shape with a richer canonical project model.
- Normalize dates, links, outcomes, and artifact fields.
- Add related references to blog posts and resume profiles.

### Phase 2: Promote Portfolio To A Real Module

Status: implemented in baseline form

- Split page logic from content access.
- Add a portfolio query layer.
- Add index and detail routes.
- Add filter and sort state.

### Phase 3: Improve Portfolio Experience

Status: partially implemented

- Build project cards with better information hierarchy.
- Build a project detail template.
- Add reusable sections for challenges, outcomes, and links.
- Reuse featured content on Home.

### Phase 4: Introduce Showcase

Status: implemented in baseline form

- Create a single editorial landing route.
- Add curated story blocks that reference canonical portfolio projects.
- Add cross-links to Blog and Resume.
- Keep the initial scope small and hand-authored.

### Phase 5: Shared Refinement

Status: ongoing

- Add tests for content integrity and route behavior.
- Add empty and partial data states.
- Review how Portfolio and Showcase behave under each theme.

## Guardrails

- Do not duplicate project facts across Portfolio and Showcase.
- Do not let Showcase become a second full portfolio index.
- Do not let Portfolio become a blog substitute with long prose-first articles.
- Keep Home as the overview surface, Portfolio as the archive, and Showcase as the curated feature layer.

## Recommended Next Build Order

1. Strengthen `portfolio` filtering, taxonomy, and richer canonical metadata.
2. Expand `showcase` collection/story authoring beyond template-first content.
3. Tighten cross-module relationships among `resume`, `portfolio`, `showcase`, and `blog`.
4. Add more explicit publishing workflows and verification around official content sources.

## Notes From Validation

- This document is intentionally product-facing and should not be treated as the canonical route or provider map.
- Use `docs/project-architecture.md` for the current engineering structure and Mermaid diagrams.
