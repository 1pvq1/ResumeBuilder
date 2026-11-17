# UI Copy and Hard-Code Standards

## Purpose
This project keeps user-facing copy in a single, versioned source so it is easier to maintain, localize, and expand. UI copy should not be written inline in render components or feature files when it is meant for end users.

## Required practice
- Keep all visible UI strings under the app i18n resource module at `resume-react/src/app/i18n/appStrings.ts`.
- Import `getAppUiStrings(locale)` and read the translated text from that shared bundle instead of embedding raw text in JSX.
- Add an entry for every supported language (English, Chinese, French, and Russian) for every new visible label or helper text.
- When a screen needs a new label, update the shared resource first and then consume it from the UI.
- Avoid direct text literals in components, forms, settings panels, buttons, filenames, and helper descriptions unless they are non-user-facing code metadata.

## Review checklist
Before merging UI work, verify that:
- There are no new raw UI strings in JSX.
- Copy is centralized in the shared app i18n resource.
- Locale-aware labels use the active `locale` preference.
- Every locale resource satisfies the shared `AppUiStrings` type and is included in the settings language selector.
- The shared bundle remains the single source of truth for app text.

## Why this matters
A single copy layer removes drift between the English and Chinese versions, makes translations safer, and keeps future feature work easier to extend without duplicating strings in many files.
