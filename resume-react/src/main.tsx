// src/main.tsx
import { createRoot } from 'react-dom/client';
import "./shared/styles/tokens/tokens.public.css";
import "./shared/styles/themes/tokens.minimal.css";
import "./shared/styles/themes/tokens.cyberpunk.css";
import "./shared/styles/themes/tokens.fluent.css";
import "./shared/styles/themes/tokens.material.css";
import "./shared/styles/themes/overrides.cyberpunk.css";
import "./shared/styles/themes/variants.cyberpunk.css";
import "./shared/styles/themes/platform-shell.cyberpunk.css";
import "./shared/styles/foundation/reset.foundation.css";
import "./shared/styles/foundation/base.foundation.css";
import "./shared/styles/foundation/typography.foundation.css";
import "./shared/styles/foundation/animation.foundation.css";
import "./shared/styles/foundation/print.foundation.css";
import "./shared/styles/components/button.component.css";
import "./shared/styles/components/card.component.css";
import "./shared/styles/components/glyph.component.css";
import "./shared/styles/components/field.component.css";
import "./shared/styles/components/toggle.component.css";
import "./shared/styles/components/slider.component.css";
import "./shared/styles/components/avatar.component.css";
import "./shared/styles/components/progress.component.css";
import "./shared/styles/components/timeline.component.css";
import "./shared/styles/components/feedback.component.css";
import "./shared/styles/components/tag.component.css";
import "./shared/styles/components/markdown.component.css";
import "./shared/styles/patterns/layout.pattern.css";
import "./shared/styles/pages/platform-shell.page.css";
import "./shared/styles/utilities/accessibility.utility.css";
import "./shared/styles/utilities/text.utility.css";
import "./features/resume/patterns/resume-hero.pattern.css";
import "./features/resume/patterns/resume-section.pattern.css";
import "./features/resume/components/resume-anchor.component.css";
import "./features/resume/components/resume-tabs.component.css";
import "./features/resume/pages/resume.page.css";
import "./features/resume/pages/resume-print.page.css";
import App from "./app/App";

createRoot(document.getElementById('root')!).render(
  <App />
);
