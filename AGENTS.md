# AGENTS.md — Disso (Dissolution Agreement)

> Context for AI agents working in this repo. Only things an agent would likely miss or guess wrong.

## Stack & Runtime

- **Bun-first** — runtime, bundler, and package manager. Do not install Node.js packages or use `npx`/`node` commands.
  - `bun install` — install deps
  - `bun dev` — start dev server with HMR
  - `bun start` — production server (`NODE_ENV=production`)
  - `bun build` — production build (runs `build.ts` using `Bun.build()`)
  - `bun test` — run tests (none exist yet)
- **No Vite, Webpack, or esbuild** — Bun's native bundler is used directly. Entry is via HTML imports (`src/index.html` → `src/frontend.tsx`).

## Project Structure

```
src/
  index.ts          — Bun server (HTTP + HMR dev)
  index.html        — HTML entry, loads frontend.tsx via <script type="module">
  frontend.tsx      — React entry, renders DissolutionAgreement into #root
  Dissolution.tsx   — Main app: bilingual dissolution agreement (ar/fr)
  components/       — Flat component directory (no barrel files)
    typography.tsx  — H1, H3 shared presentational components
    Typography.tsx  — DUPLICATE of typography.tsx (see bug below)
    ui/             — shadcn/ui-style primitives (button, select, etc.)
  styles/
    globals.css     — Tailwind CSS v4 base + custom theme tokens + dark mode
```

## Bilingual (ar/fr) Architecture

This app renders a **legal document** (dissolution agreement / ملحق إنهاء الشراكة) in Arabic and French side by side.

- Arabic text uses `dir="rtl"` and `lang="ar"` attributes.
- French text uses `dir="ltr"` and `lang="fr"` attributes.
- Every content component takes separate `ar` and `fr` string props (e.g. `BilingualText`, `BilingualParagraph`, `PartyCard`, `AssetSection`, etc.).
- `BilingualText` renders as a responsive two-column layout (Arabic right-aligned, French left-aligned with a border divider).
- `BilingualParagraph` renders inline as `<ar> / <fr>` within a single paragraph.

## Duplicate Typography Bug (Critical)

Two files provide identical exports:
- `src/components/Typography.tsx` (capital T — imports in `DissolutionHeader.tsx`)
- `src/components/typography.tsx` (lowercase t — imports in `AssetSection.tsx`)

**On case-insensitive filesystems (macOS, Windows) these resolve to the same file.** On Linux (production, CI) they are two separate files — one will be a stale orphan. Consolidate to one file and update all imports.

## Build & CSS

- **Tailwind CSS v4** with `bun-plugin-tailwind` (in `bunfig.toml`).
- **CSS theme tokens** defined in `styles/globals.css` using `@theme inline { ... }` (shadcn/ui pattern).
- **Dark mode** via `@custom-variant dark (&:is(.dark *))` and a `.dark` class toggle.
- `src/index.css` imports globals and adds app-specific overrides (centered layout, animated Bun logo background).
- `tsconfig.json` path alias: `@/*` → `./src/*`.

## Component Libraries

- **shadcn/ui** components in `src/components/ui/` — primitives only (button, select, card, etc.), not customized for this app's look.
- **Main document components** are custom and live in `src/components/` (not under `ui/`).
- `cn()` utility from `@/lib/utils` merges Tailwind classes with `clsx` + `tailwind-merge`.

## Conventions & Gotchas

- **No linting or formatting config** exists — there is no `.eslintrc`, `.prettierrc`, or `.editorconfig`.
- **No tests** — `bun:test` is available but no test files exist.
- **HMR reload** uses the `import.meta.hot.data.root` pattern (not React Fast Refresh). The root element is preserved across HMR updates in `frontend.tsx`.
- **Print styles** are handled via `print:` Tailwind variants throughout the Dissolution components (white background, black text, visible borders).
- **No `.env`** loading — Bun loads `.env` automatically, but no environment variables are used currently.
- **Git tracks `dist/`** in `.gitignore` — build output is ephemeral.