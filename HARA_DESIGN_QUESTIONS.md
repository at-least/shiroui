# Design Questions — Hara Review Round 1

Items where design intent and accessibility trade off. Not bugs — design decisions that need owner input.

## 1. Tertiary foreground contrast (WCAG AA)

`--color-tertiary-foreground: oklch(0.588 0 0)` yields ~4.17:1 on white. WCAG AA requires 4.5:1 for normal text. This color is used for: badges, tags, breadcrumbs, table headers, h5/h6, blockquotes, `dt`, `small`, `kbd`, separator labels, fieldset legends.

**Options:**
- A) Darken to `oklch(0.545 0 0)` (~4.5:1) — meets AA, slightly more visible
- B) Keep as-is — the design intent is "quiet metadata" and these are all secondary text
- C) Darken only for elements that appear at <12px sizes

## 2. Input border contrast (WCAG 2.1 SC 1.4.11)

`--input-border: oklch(0.82 0 0)` yields ~1.74:1 on white. SC 1.4.11 requires 3:1 for UI component boundaries. The design explicitly says "borders barely there, like pencil lines."

**Options:**
- A) Darken to `oklch(0.66 0 0)` (~3:1) — meets requirement but changes pencil-line aesthetic
- B) Keep as-is — the hover state (`oklch(0.6 0 0)`) and focus state (dark border + ring) provide sufficient affordance when interacting
- C) Add a subtle inner shadow or background tint instead to mark input boundaries

## 3. Minimum font size — 10px across 12 elements

The typography system uses 10px (7.5pt) for metadata: h5, h6, table `th`, badge, tag, breadcrumb, `dt`, fieldset `legend`, list-header, list-item trailing text, separator-label, avatar-sm text. The review spec requires >= 11pt (14.67px).

This is a core design decision matching hara.ndc.co.jp's typography hierarchy. Changing to 12px+ would fundamentally alter the scale relationships.

**Options:**
- A) Increase all 10px to 11px — minimal visual impact, closer to 11pt
- B) Increase all 10px to 12px — clearly meets accessibility, noticeable change
- C) Keep as-is — this is a design-system decision, document the rationale
- D) Only increase to 11px for interactive elements (breadcrumb links, tags), keep 10px for static metadata (badges, th, legend)
