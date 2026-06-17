# Cyberpunk UI Component Atlas Specs

## Brief
- Deliver a three-page cyberpunk design-system atlas with only isolated components.
- Keep the output image-first, not code-first.
- Use GPTimage2 via the built-in image generation path.
- Forbid readable text, numerals, browser chrome, device frames, and full UI pages.

## Shared Visual System
- Background: dark graphite with restrained HUD grid depth and subtle scanlines.
- Palette: cyan, electric blue, ultraviolet purple, magenta, sparse neon yellow, cool white highlights.
- Surfaces: holographic panels, thin technical borders, chamfered corners, glowing outlines.
- Composition: clean 16:9 landscape artbook plates with isolated component bays and controlled negative space.

## Page Inventory

### Page 1
- Top navigation strip
- Compact side rail
- Segmented HUD navigation strip
- Buttons with normal, hover, and pressed states
- Empty field, focused field, search-like field, multiline frame
- Off and on toggle variants
- Multiple slider variants

### Page 2
- Icons for settings, user, map, inventory, warning, and related system glyphs
- Circular, hex, and clipped hologram avatar frames
- Pill, angular, alert, selected, and chip-like tags
- Linear, segmented, scanner, and radial progress components

### Page 3
- Info card shell
- Profile card shell
- Horizontal and vertical timeline strips
- Node, connector, active node, and checkpoint elements
- Success, info, warning, and error notification popups

## Final GPTimage2 Prompts

### `cyberpunk-ui-atlas-page-1.png`
```text
Use case: ui-mockup
Asset type: cyberpunk design-system artbook plate saved into a project docs folder
Input images: Image 1: visual grounding reference only for border language, neon framing, HUD density, and cyan-magenta cyberpunk tone; do not copy its webpage composition or any text callouts
Primary request: create page 1 of a three-page cyberpunk UI component atlas showing only isolated atomic interface components, arranged like a premium design system sheet rather than a real product page
Scene/backdrop: clean dark graphite studio backdrop with restrained HUD grid depth, subtle scanlines, thin technical outer border, generous negative space, no city scene and no environmental illustration
Subject: navigation bars, button states, input fields, toggles, and sliders presented in separate showcase bays
Style/medium: high-fidelity futuristic UI mockup, holographic HUD artbook sheet, crisp and professional
Composition/framing: 16:9 landscape, modular atlas layout, multiple isolated component panels, no assembled full screen, no dashboard, no website, no device mockup
Lighting/mood: electric cyan and ultraviolet glow with controlled neon yellow accents, polished and precise rather than noisy
Color palette: dark graphite, electric blue, cyan, ultraviolet purple, hot magenta, sparse neon yellow, soft icy white highlights
Materials/textures: holographic glass panels, sharp chamfered edges, glowing outlines, subtle grid, subtle scanlines, clean panel lighting
Text (verbatim): ""
Constraints: absolutely no readable text, no letters, no words, no numerals, no browser chrome, no logos, no labels, no captions; use abstract bars, dots, slots, and geometric glyph marks instead of text; all components must be isolated and clearly read as style-guide samples; buttons must visibly show normal hover and pressed states; include one top navigation strip, one compact side rail, one segmented HUD nav strip, multiple buttons, empty and focused input fields, search-like field, multiline frame, off and on toggles, and several slider variants; keep neon yellow as a small accent only; background must remain clean and subdued
Avoid: real UI pages, lorem ipsum, hidden alphanumeric marks, characters, portraits, fake app dashboards, device frames, busy scenery, excessive glow bloom
```

### `cyberpunk-ui-atlas-page-2.png`
```text
Use case: ui-mockup
Asset type: cyberpunk design-system artbook plate saved into a project docs folder
Input images: Image 1: visual grounding reference only for thin technical borders, modular HUD framing, cyan-magenta glow language, and dark cyberpunk tone; do not copy its text callouts or webpage layout
Primary request: create page 2 of a three-page cyberpunk UI component atlas showing only isolated identity and status components arranged like a premium style-guide sheet
Scene/backdrop: clean dark graphite backdrop with restrained grid depth, subtle scanlines, thin technical outer border, calm negative space, no environmental scenery
Subject: icons, avatars, badges or tags, and progress indicators presented in dense modular showcase bays
Style/medium: high-fidelity futuristic UI mockup, holographic HUD component atlas, polished professional artbook plate
Composition/framing: 16:9 landscape, denser than page 1, grid-like component index, isolated bays only, no assembled application screen, no dashboard, no website, no device mockup
Lighting/mood: electric cyan and ultraviolet glow with restrained hot magenta and sparse neon yellow accents, technical and precise
Color palette: dark graphite, cyan, electric blue, ultraviolet purple, magenta, small neon yellow accents, cool white highlights
Materials/textures: holographic glass, luminous outlines, chamfered edges, subtle scanlines, subtle HUD grid, clean panel lighting
Text (verbatim): ""
Constraints: absolutely no readable text, no letters, no numerals, no labels, no logos, no captions, no browser chrome; use only abstract bars, dots, geometric glyphs, slots, chips, and silhouettes; include icon samples for settings, user, map, inventory, warning, and a few related system glyphs; include circular, hex, and clipped hologram avatar frames with abstract non-real portrait placeholders only; include pill tags, angular tags, alert tags, selected tags, and small chip variants; include linear progress bars, segmented bars, thin scanner bars, and radial micro-progress components; all elements must read as isolated design-system samples, not as cards from a real app; keep neon yellow as a small accent only; keep the page slightly denser and more modular than page 1
Avoid: words, numbers, pseudo-text, hidden alphanumerics, full profile cards, real faces, assembled app screens, dashboards, device frames, scenery, excessive bloom
```

### `cyberpunk-ui-atlas-page-3.png`
```text
Use case: ui-mockup
Asset type: cyberpunk design-system artbook plate saved into a project docs folder
Input images: Image 1: visual grounding reference only for the thin technical framing, cyan-magenta glow system, and HUD presentation language; do not copy its webpage composition or any text callouts
Primary request: create page 3 of a three-page cyberpunk UI component atlas showing only isolated surfaces and feedback components arranged like a premium design-system artbook plate
Scene/backdrop: clean dark graphite backdrop with restrained grid depth, subtle scanlines, thin technical outer border, generous controlled negative space, no environmental scene
Subject: isolated info card and profile card shells, timeline elements, and notification popup components presented as larger cinematic modules
Style/medium: high-fidelity futuristic UI mockup, holographic HUD atlas plate, polished and professional
Composition/framing: 16:9 landscape, fewer but larger modules than page 2, clear component separation, no full app screen, no dashboard, no website, no device mockup
Lighting/mood: electric cyan and ultraviolet glow, magenta accents, sparse neon yellow used mainly for warning emphasis, precise and dramatic
Color palette: dark graphite, cyan, electric blue, ultraviolet purple, magenta, restrained neon yellow, icy white highlights
Materials/textures: holographic glass, sharp chamfered edges, glowing outlines, subtle scanlines, subtle HUD grid, precise panel lighting
Text (verbatim): ""
Constraints: absolutely no readable text, no letters, no numbers, no labels, no captions, no browser chrome, no logos; use abstract bars, dots, slots, image placeholders, silhouettes, and geometric glyph marks instead of text; include an isolated info card shell and profile card shell with abstract placeholder content only; include horizontal and vertical timeline strips with nodes, connectors, active nodes, and checkpoint clusters; include multiple notification popup variants for success, info, warning, and error expressed through geometry, icon shape, color, and glow only; all modules must read as isolated component showcase items rather than a page layout; keep neon yellow accent-only and mostly in warning areas; maintain clean 16:9 framing and shared visual language with the earlier pages
Avoid: readable text, hidden alphanumerics, complete dashboards, real product pages, portraits with facial detail, full navigation layouts, device frames, scenery, excessive glow bloom
```

## Output Normalization
- Raw GPTimage2 extracts were generated at `1536x1024`.
- Canonical shipped PNGs were center-cropped to `1536x864` to make the set a consistent 16:9 atlas.
- Raw extracts are preserved in `_legacy/`.

## QA Checklist
- No readable text or numerals on any page
- No browser chrome, device framing, or logos
- No page reads like a dashboard, landing page, or assembled product screen
- All required component families are present across the three pages
- Neon yellow remains accent-only
- Shared HUD border language and palette feel consistent across the set
- Canonical PNGs all share the same `1536x864` dimensions

## Asset Manifest
- `cyberpunk-ui-atlas-page-1.png`
  - Purpose: navigation and core controls
  - Source: GPTimage2 built-in generation, normalized on 2026-06-17
- `cyberpunk-ui-atlas-page-2.png`
  - Purpose: identity and status components
  - Source: GPTimage2 built-in generation, normalized on 2026-06-17
- `cyberpunk-ui-atlas-page-3.png`
  - Purpose: surfaces and feedback components
  - Source: GPTimage2 built-in generation, normalized on 2026-06-17
