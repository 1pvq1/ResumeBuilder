# Architecture Modernization Plan

This is the living execution record for the platform architecture and CSS modernization work. `docs/project-architecture.md` describes the implemented system; this document tracks planned work, migration status, decisions, measurements, and follow-up notes.

Last updated: August 23, 2026

## Status Legend

| Status | Meaning |
| --- | --- |
| `planned` | Accepted work that has not started |
| `in progress` | Work is actively being implemented and verified |
| `blocked` | Work cannot proceed without a documented dependency or decision |
| `complete` | Acceptance gates passed and obsolete code was removed |

## Baseline

| Measure | August 22, 2026 baseline | Target |
| --- | ---: | ---: |
| Unit and architecture tests | 112 passing | All passing |
| ESLint | 9 errors, 1 warning | 0 errors, 0 warnings |
| Initial JavaScript | 540.19 kB | Below 450 kB |
| Initial CSS | 158.01 kB | Below 110 kB |
| Largest active CSS file | 608 lines | No unapproved file above 350 lines |
| Feature CSS imported globally | Resume | None |

## Architecture Decisions

### ADR-001: Native CSS remains the styling language

Status: accepted

The project will continue using native CSS custom properties, cascade layers, and flat BEM/CUBE-style selectors. Sass, Less, CSS-in-JS, and a project-wide CSS Modules migration are out of scope. Runtime theme changes require values that remain in the browser cascade; compile-time variables would create a second token model without solving ownership or loading boundaries.

### ADR-002: CSS ownership follows runtime ownership

Status: accepted

Only tokens, foundation, genuinely cross-feature components, shared patterns, utilities, and shell styles load globally. Feature styles are imported by lazy feature route entries. Responsive rules remain beside the component, pattern, or page they modify.

### ADR-003: Shared code requires demonstrated reuse

Status: accepted

A style or UI implementation enters `shared` only after at least two independent features use the same semantic contract. Repeated low-level declarations such as `display: grid` are not sufficient evidence. Shared code must not contain feature business names or feature selectors.

### ADR-004: Theme identity belongs to CSS and data attributes

Status: accepted

Shared React APIs use neutral names. Theme identity is expressed through semantic tokens and stable `data-theme`/variant attributes. Existing `Cyberpunk*` exports are migration shims only.

### ADR-005: File size is a review signal, not the sole split rule

Status: accepted

CSS and UI files should normally remain below 250 lines. Files above 350 lines require a documented exception proving they contain one stable responsibility. Import-only entry files are exempt.

## Target CSS Structure

```text
src/
  shared/styles/
    entries/
      core.entry.css
      themes.entry.css
    tokens/
    foundation/
    components/
    patterns/
    pages/platform-shell/
    themes/
      minimal/
      fluent/
      material/
      cyberpunk/
  features/<feature>/styles/
    entries/
    components/
    patterns/
    pages/
    themes/
```

Naming contracts:

- Standard file: `<role>.<layer>.css`
- Theme override: `<role>.<layer>.<theme>.css`
- Import-only route barrel: `<route>.entry.css`
- Cascade order: `tokens, foundation, components, patterns, pages, utilities`
- Prefixes: `.c-` shared components, `.o-` layout objects, `.p-` feature patterns, `.pg-` page/coordinator surfaces, `.u-` utilities

## Migration Matrix

| Current area | Target owner | Status |
| --- | --- | --- |
| Resume CSS imports in `main.tsx` | Lazy Resume route entries | complete |
| `variants.cyberpunk.css` | Cyberpunk token, component, pattern, and motion files | complete |
| `resume-editor-settings.component.css` | Inspector, choice, preview, and summary files | complete |
| `resume-editor.page.css` | Shell, topbar, rail, split toolbar, and viewport files | complete |
| `resume-section.pattern.css` | Section shell, About, tag list, collection, and certificate files | complete |
| Aggregate Resume responsive CSS | Workspace, viewer, and editor responsive page files | complete |
| `blog.page.css` | Index, management, and editor route surfaces | complete |
| Home page and hero CSS | Route, hero, project grid, status, and editor files | planned |
| Shell preview CSS | App-preferences styles and Lab feature styles | planned |
| `Cyberpunk*` shared implementations | Neutral primitives/components/patterns | complete; wrappers retained temporarily |

## Execution Phases

### Phase 1: Guardrails

- [x] Record baseline architecture, bundle, CSS, and quality metrics.
- [x] Create the living roadmap and link it from engineering documentation.
- [x] Restore a zero-error, zero-warning ESLint baseline.
- [x] Add Stylelint and a CSS architecture audit command.
- [x] Strengthen architecture tests for lazy routes, feature runtimes, CSS entries, and domain facades.

### Phase 2: Loading Boundaries

- [x] Keep `PlatformShell` mounted while lazy route content suspends.
- [x] Move feature CSS out of the global entry and into lazy route entries.
- [x] Defer feature runtime/provider construction until required.
- [x] Confirm public paths, shellless print routes, and deep links remain compatible through route tests and production build.

### Phase 3: State Ownership

- [x] Add equality-aware preference selectors.
- [ ] Migrate broad `useAppPreferences()` consumers to focused selectors/actions.
- [x] Replace render-time workspace storage reads with revision-keyed and feature-published cached snapshots.
- [ ] Separate workspace queries, commands, readiness, and synchronization services.

### Phase 4: Resume Vertical Split

- [x] Extract stateless About, Skills, Projects, Experience, Education, and Certificates views.
- [ ] Move theme/design resolution into selectors or screen view models.
- [x] Replace effect-synchronized document initialization with a keyed editor session.
- [x] Isolate preview context, certificate fixtures, split sizing, and workspace coordination from editor presentation.

### Phase 5: CSS Decomposition

- [x] Split Cyberpunk theme expression by semantic family and layer.
- [x] Split Resume editor, settings, viewer section, and responsive styles by owner.
- [ ] Preserve selectors until route and visual parity checks pass.
- [x] Delete aggregate content files after all imports moved; retain import-only compatibility barrels where required.

### Phase 6: Shared UI Consolidation

- [x] Move implementations into neutral primitive/component/pattern files.
- [x] Reverse `Cyberpunk*` compatibility exports to point at neutral implementations.
- [ ] Remove compatibility shims after one complete verification cycle.
- [x] Centralize semantic status, overlay, on-accent, translucent surface, and control tokens.

### Phase 7: Secondary Features

- [ ] Apply screen/view/section and route-style-entry boundaries to Home.
- [x] Split Blog route surfaces and styles.
- [ ] Split Portfolio and Showcase screens into stateful screens and stateless views.
- [ ] Move Lab fixtures and previews out of shell/shared page ownership.

### Phase 8: Cleanup

- [ ] Remove compatibility facades, dead selectors, duplicate declarations, and temporary exceptions.
- [ ] Confirm no feature style is loaded before its route.
- [ ] Confirm no active dependency reaches deprecated CSS.
- [ ] Update `docs/project-architecture.md` to reflect the completed implementation.

## Acceptance Gates

- `npm run lint`, `npm test`, `npm run build`, `npm run lint:styles`, and `npm run audit:css` pass.
- Playwright covers shell persistence, settings, Home, Resume workspace/viewer/editor/print, Blog, Portfolio, and Showcase on desktop and mobile.
- Minimal, Cyberpunk, Fluent, and Material retain visual and interaction parity.
- Initial JavaScript is below 450 kB and initial CSS is below 110 kB, or an exception records the measured blocker and next reduction.
- Feature-specific CSS chunks are emitted and no feature CSS remains in the global entry.
- No unapproved active CSS or UI file exceeds 350 lines.

## Follow-up Notes

### August 23, 2026

- Phase: Guardrails and structural migration kickoff.
- Completed: baseline review, architecture decisions, target CSS organization, migration inventory.
- Remaining risks: shell-level suspense, eager feature providers, broad preference/workspace subscriptions, oversized Cyberpunk and Resume files.
- Bundle measurements: 540.19 kB initial JavaScript; 158.01 kB initial CSS.
- Visual regression status: baseline workflow exists in `visual-tests/settings-shell.spec.ts`; broader route coverage is still required.
- Next action: restore lint, preserve the shell across lazy route loading, and move Resume CSS to route-owned entries.

### August 23, 2026 - implementation pass

- Phase: Guardrails, loading boundaries, Resume vertical split, CSS decomposition, and shared UI consolidation.
- Completed: zero-warning ESLint; Stylelint and CSS audit; shell-preserving route suspense; lazy feature runtimes/providers; route-owned CSS; cached workspace catalog; equality-aware preference selectors; neutral shared UI ownership; Resume section views; Cyberpunk, Resume, and Blog CSS decomposition.
- Remaining risks: broad compatibility hooks still exist in settings-heavy screens; `resumeDesign.ts` remains a documented pure-rule size exception candidate; Cyberpunk compatibility wrappers require a later removal cycle; broader visual coverage is still pending.
- Verification: 116 unit and architecture tests pass; ESLint, Stylelint, CSS audit, production build, and diff checks are clean.
- Bundle measurements: 413.08 kB initial JavaScript and 96.25 kB global CSS. Feature-specific JavaScript and CSS chunks are emitted.
- Visual regression status: desktop and 390 px browser checks passed for fixed shell/header behavior, viewport-fixed utility controls, centered settings modal, Cyberpunk persistence, lazy Home/Resume/Blog/Portfolio/Showcase routes, and shellless Resume viewer/print routes. Broader four-theme screenshot baselines remain follow-up work.
- Next action: continue focused selector migration and secondary feature screen/view extraction, then remove compatibility wrappers after a full visual-baseline cycle.
