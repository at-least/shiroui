# Refactor Questions

Items that need user input before proceeding.

## js/tabs.js
- **Problem**: `tabs.parentElement.querySelectorAll(".tab-panel")` assumes tab panels are siblings of `.tabs`. If `.tabs` is wrapped in an extra container, panels won't be found. Also, nested `.tabs` components pollute each other's `querySelectorAll(".tab")`.
- **Options**: A) Use `data-tabs` wrapper as the container boundary (requires scoping queries). B) Document the DOM structure constraint. C) Leave as-is (works for all current usage).
- **Status**: Skipped

## src/css/shiroui.css — secondary color tokens
- **Problem**: `--color-secondary`, `--color-secondary-hover`, `--color-secondary-active`, `--color-secondary-foreground` are defined in `:root` and `@theme` but no component CSS uses them.
- **Options**: A) Remove to reduce noise. B) Keep for Tailwind utility usage (`bg-secondary`, etc.) and document the intent.
- **Status**: Skipped

## dist/ tracked in git
- **Problem**: `dist/` contains build artifacts (`shiroui.cdn.css`, `shiroui.cdn.min.css`) that are committed to git. Can become stale if source changes without rebuilding.
- **Options**: A) Add `dist/` to `.gitignore` and attach built files to GitHub Releases instead. B) Keep tracked for GitHub-based `npm install` (so consumers get `dist/` without building).
- **Status**: Skipped

## docs — missing component pages
- **Problem**: `breadcrumb.css`, `callout.css`, `progress.css`, `separator.css` exist in `src/css/components/` but have no doc pages or nav entries. Breadcrumb is used in `kitchen-sink.njk`.
- **Options**: A) Create doc pages for all four. B) Create only for breadcrumb and callout (which are complete components), mark progress/separator as internal.
- **Status**: Skipped

## docs — missing Selectors sections
- **Problem**: `badge.njk`, `button.njk`, `card.njk`, `switch.njk`, `table.njk`, `tabs.njk` lack the `<h2>Selectors</h2>` + `<dl>` section that all other component pages have.
- **Options**: A) Add Selectors sections to all six. B) Remove Selectors sections from all pages (less consistent but less maintenance).
- **Status**: Skipped

## src/css/shiroui.css — dark mode not implemented
- **Problem**: CLAUDE.md documents dark mode as "class-based (`.dark` on `<html>`). All CSS variables swap in `.dark {}` block." However, no `.dark {}` block exists anywhere in the source. The feature is documented but not implemented.
- **Options**: A) Implement dark mode token overrides. B) Remove the dark mode claim from CLAUDE.md until it's built.
- **Status**: Skipped

## src/css/components/elements.css — hard-coded colors in SVG data URIs
- **Problem**: Select chevron (`stroke='%23888580'`), checkbox check/indeterminate (`stroke='white'`), and radio dot (`fill='white'`) use literal colors in data URIs. These cannot adapt to theme overrides or dark mode. Would need `mask-image` + `background-color: var(--token)` approach.
- **Options**: A) Migrate to mask-image pattern now. B) Defer until dark mode is implemented.
- **Status**: Skipped

## docs — typography inconsistency in macros.njk
- **Problem**: The `example` macro renders labels as `<h3>` at 16px/500 weight, but CLAUDE.md specifies H3 as 14px/400. The docs headings are intentionally larger than the component library's typography, but this divergence is undocumented.
- **Options**: A) Change macro to 14px/400 to match CLAUDE.md. B) Document that docs-specific styles intentionally differ from the component typography.
- **Status**: Skipped
