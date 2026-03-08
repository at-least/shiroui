# CLAUDE.md — Shiro UI

UI components inspired by Kenya Hara's "Shiro" (白) design philosophy — emptiness as potential, restraint as eloquence, warmth in absence. Tailwind CSS v4 plugin. Pure CSS with optional JS for interactive components.

## Design Philosophy

Based on Kenya Hara's book "Shiro" and his body of work at NDC / MUJI:

- **Emptiness (空白 kuhaku)** — white is not absence but invitation. Components have generous padding, wide letter-spacing, tall line-height.
- **Restraint** — only one chromatic color: vermillion (朱色). Everything else is warm monochrome. No springs, no bouncing, no scale transforms.
- **Ma (間)** — the interval between. Spacing is intentionally larger than typical UI libraries.
- **Materiality** — surfaces are flat. No shadows, no elevation. Borders are pencil-thin.
- **Precision** — zero border-radius everywhere. Pure rectangles. Geometry is clean and exact.

## Project Structure

```
src/css/
  shiroui.css          # Main entry — CSS variables, theme tokens, base, @import components
  shiroui.cdn.css      # CDN bundle — includes Tailwind + shiroui.css via source(none)
  components/           # 16 component CSS files (button, card, dialog, …)
js/                     # 4 JS files for interactive components (dialog, tabs, popover, disclosure)
```

## Commands

```bash
npm install              # install dependencies
npm run build            # build CDN bundle to dist/
npm run dev              # build docs site + serve on :8001
npm test                 # run Playwright tests
```

## Architecture

- **No framework** — plain HTML, CSS, JS. No build step for components.
- **Tailwind CSS v4 plugin** — users `@import "shiroui"` alongside `@import "tailwindcss"`.
- **CDN variant** — `shiroui.cdn.css` bundles Tailwind + all components via `source(none)`.
- **`.shiro` scope** — all component CSS lives inside `@scope(.shiro) to (.shiro-reset)`. Users must add `.shiro` to an ancestor element. `.shiro-reset` creates escape boundaries.
- **Component CSS** — each component in `src/css/components/*.css`, imported by `shiroui.css` inside `@layer components` within the `@scope(.shiro)` block.
- **Component JS** — vanilla JS, no dependencies. Each file is self-contained (IIFE).
- **Dark mode** — not yet implemented. Planned as class-based (`.dark` on `<html>`) with CSS variable overrides.

## Typography System (matched to hara.ndc.co.jp)

| Element | Size | Weight | Letter-spacing | Notes |
|---|---|---|---|---|
| Body (`:scope`) | 13px | 400 | normal | line-height 1.8 |
| H1 | 16px | 400 | normal | Content title |
| H2 | 14px | 700 | 0.08em | Section label |
| H3 | 14px | 400 | normal | Subsection |
| H4 | 13px | 400 | normal | Same as body |
| H5, H6 | 10px | 400 | 0.06em | Uppercase, gray metadata |
| Navigation/buttons | 13px | 400 | 0.08em | Tracked for labels |
| Metadata (badges, tags, dates) | 10px | 400 | normal/0.06em | Gray tertiary |

Hierarchy is communicated through **spacing and weight**, not size. Only H2 uses bold.

## Conventions

- CSS class names: `btn-filled`, `btn-outlined`, `btn-ghost`, `btn-muted`, `card`, `dialog`, `tabs`, `tab`, `badge`, `tag`, etc.
- No utility classes in component markup — Tailwind utilities are for user customization only.
- JS files have a `// ComponentName — shiroui` header comment on line 1.
- Button variants: `btn-filled` (black), `btn-outlined` (border), `btn-ghost` (text only), `btn-muted` (muted text).

## Naming

Component names follow web conventions:

| ShiroUI | Purpose |
|---|---|
| Tabs | Tab navigation with underline indicator |
| Badge | Small status label |
| Tag | Removable categorization label |
| Callout | Notice with left border |
| Disclosure Group | Accordion (one-at-a-time details) |
| List | Vertical item list with dividers |
| Popover | Floating surface with menu variant |

## Publishing

- Registry: **GitHub Releases** (not npm registry)
- Workflow: bump `version` in package.json → `git tag -a vX.Y.Z` → `git push origin vX.Y.Z` → `gh release create`
