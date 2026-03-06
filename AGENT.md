# Slides Professional - Agent Guide

## Architecture

- **App.tsx** — Entry point. Exports `default function App()` which initializes a Reveal.js deck (theme: `white`, transition: `slide`) and composes all slide components with `isNested` prop.
- **Slide.tsx** — Wrapper component. When `isNested=true`, renders children directly (used inside App). When standalone, creates its own Reveal.js deck for single-slide preview. Exports both `Slide` (named) and `SlidePreview` (default).
- **styles.css** — Global styles scoped under `.reveal`. System sans-serif font family. Clean light theme with dark navy headings (`#1a1a2e`) and indigo accent (`#667eea`).
- **slides/** — Six numbered slide files (01-Title through 06-Summary). Each exports a named component and a default preview function. Slides accept optional props with defaults and wrap content in `<Slide isNested={isNested}>`.

Slide flow follows a business presentation structure: Title -> Agenda -> Overview -> Details -> Data -> Summary. The Details slide uses a `.two-column` layout; the Data slide uses a `.metrics-grid`.

## Styling

- Single `styles.css` file with plain CSS (not CSS modules).
- Light theme (Reveal `white` theme base) with navy `#1a1a2e` headings and indigo `#667eea` accents.
- Specialized professional components: `.agenda-list` (ordered list), `.two-column` layout with `.column` children, `.metrics-grid` (2x2 grid of `.metric-card` with value/label/change), `.action-items` with numbered circles, `.hint` for small footer text.
- Green `#10b981` used for `.metric-change.positive` indicators.

## Extension Points

- Add a new slide by creating `slides/0N-Name.tsx`, exporting a named component and default preview, then importing/rendering it in `App.tsx`.
- Use the `.two-column` layout pattern for any slide needing side-by-side content.
- Extend `.metrics-grid` for additional data visualization slides; pair with `.metric-change.positive` for trend indicators.

## Constraints

- Reveal.js is initialized in embedded mode (`embedded: true`, `hash: false`). Do not enable hash-based routing.
