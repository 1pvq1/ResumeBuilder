# Architecture Inquiry - Q&A

Please fill in your answers or select the desired options below. I will use your feedback to update the implementation plan and organize the tasks.

---

### Q1: Should the resume builder support dynamic editing?
*Do you want users to edit their resume directly on the screen (interactive form builder) and save drafts, or is it read-only for now (viewing and printing static data profiles)?*

- [ x ] **Option A (Recommended):** View-only & Printable first. Focus on structural clean-up, multi-theme layouts, styling scope isolation, and print styling. Add editable forms later.
- [ ] **Option B:** Fully Interactive. Include in-browser editing, form state management in ViewModel, and drafts saved to `localStorage`.
- **Your Answer/Notes:** 

---

### Q2: Developer Profile Data
*Currently, `resume_dev.ts` only contains a skills list, and the developer page mixes in security analyst data for projects and experiences. Should we populate a complete, developer-focused profile dataset (e.g., frontend/backend project experience, developer education, developer objectives)?*

- [ x ] **Option A (Recommended):** Yes, construct a complete and standalone Developer Profile dataset (`dev.profile.ts`) so that the developer resume is factually consistent and professional.
- [ ] **Option B:** No, keep it as is (merging skills with security-oriented data).
- **Your Answer/Notes:** 

---

### Q3: Styling & Scoping Strategy
*To fix the global CSS pollution caused by `cyber.css` and `fluent.css`, which scoping strategy do you prefer?*

- [ x ] **Option A (Recommended):** Use CSS Modules (e.g., `Cyberpunk.module.css`) for the non-Material themes to guarantee 100% style isolation without CSS class collisions.
- [ ] **Option B:** Use scoped class selectors (e.g. wrapping each theme page in a container like `<div className="theme-cyberpunk">` and nesting all CSS rules under `.theme-cyberpunk`).
- **Your Answer/Notes:** 

---

### Q4: Printable PDF Features
*Should we implement print-specific styling (using `@media print`) for all templates to ensure they print beautifully to standard A4 paper sizes without breaking layouts?*

- [ x ] **Option A (Recommended):** Yes, ensure every layout has high-quality print styling (hiding headers/footers, optimizing margins and colors for ink, disabling neon box-shadows on print).
- [ ] **Option B:** Not a priority right now.
- **Your Answer/Notes:** 

---
