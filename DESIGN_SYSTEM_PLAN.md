# PlanAfter Design System — Master Plan

> **Owner:** Violetka Alexieva
> **Editor:** Claude (live)
> **Started:** 2026-05-29
> **Status:** Phase 1 (Comprehensive Audit)

---

## 1. The Mission (Professional Prompt)

> **Build the complete, living, executable design system for PlanAfter.**
>
> Every visual element, every component, every pattern, every interaction state that exists or will exist on the platform must be captured here — with its canonical rule, all its known variations, the reason each variation exists, and the decision criteria for picking between them. The output is a single HTML document where every example is *live and interactive* — you hover it, you click it, you see the state change, you read the spec.
>
> This is not a style guide that documents what was built. It is the **single source of truth** that drives what gets built next. Before any new screen, component, or HTML page is created on the platform, the developer (or AI agent) consults this doc, finds the relevant pattern, and uses the canonical class or — if no pattern exists — adds a new section here following the New Component template.
>
> The doc is also the **inconsistency tracker**: when the same purpose is solved by two different implementations in the codebase, both are listed side by side with a recommendation, and the user decides which becomes canonical.

### Output format

A single `design-system.html` file with:
- Sticky sidebar navigation grouped by category (Foundations / Surfaces / Inputs / Buttons / Display / Overlays / Patterns / Inventory / Issues / New).
- Each component section has: title + tagline + live interactive demo + spec table + state machine + DO/DON'T + where-used file list + memory reference + asset paths + JS API (if behavior).
- Token swatches that render the actual colors / fonts / shadows.
- "Deep patterns" section for non-obvious cross-cutting rules (pad-in-pad nesting, hit zone catalog, +Add variants, life dot, etc.).
- "Inconsistencies" section listing every variance found with options to standardize.
- "Add new component" template for future additions.

### Methodology

1. **Top-down sweep:** start from the page level, work inward to components, then atomic elements.
2. **Memory cross-reference:** every locked pattern in `memory/*.md` must appear in the doc; every doc section that's locked must reference its memory file.
3. **Live verification:** when you write a spec, render it in the demo box. If the demo breaks, the spec is wrong.
4. **No invented values:** every dimension, color, font, shadow, transition must come from either an XD spec (with file path), a memory file, or an existing `_shared.css` / `_onboarding.css` rule. Never make up canonical values.
5. **Variations are first-class:** when a pattern has variants, each variant gets its own row in a table with the delta explained.
6. **Decision logging:** when Violetka chooses between two options, the decision + date + rationale gets logged in the relevant section.

### Decision criteria for canonical vs variation

| Question | If yes → variation | If no → canonical |
|---|---|---|
| Does the existing class look identical in this context? | — | Canonical |
| Does the visual differ for a specific reason (context dictates dark text / different color / different size)? | Variation | — |
| Are there 3+ instances with this same delta already? | Variation should become its own canonical | — |
| Is the delta only one inline-style override (e.g., height for textarea)? | Inline style is fine, no variation needed | — |

### Maintenance protocol

- **Before adding any new component** to the codebase: search this doc. If matched → use the existing class.
- **After committing a new component**: add a section here with live demo + spec + reason it didn't fit existing patterns.
- **Quarterly review:** scan inconsistencies, retire patterns that no longer exist in code, promote ad-hoc patterns that have grown to 3+ usages to canonical.
- **Memory sync:** when a section gets locked, write the matching `memory/project_xxx_specs.md` file.

---

## 2. The Phased Plan

### Phase 1 — Comprehensive audit (NOW)
Every HTML file, every component instance, every visual pattern catalogued. Per-file inventory. Cross-file variation map.
**Deliverable:** `audit-findings.md` and updated `design-system.html` Component Inventory section.

### Phase 2 — Pattern categorisation
Categorize findings into: (a) Canonical patterns (locked, documented), (b) Variations of canonical (legitimate context-specific), (c) Inconsistencies (same purpose, different implementations — need decision), (d) One-offs (single-use, document but flag for review).
**Deliverable:** Inconsistency section populated with decisions needed.

### Phase 3 — Resolve inconsistencies
Walk through each inconsistency with Violetka, decide canonical, document the rationale. Update code to align (or explicitly leave legacy per "don't touch" policy).
**Deliverable:** All inconsistencies resolved or flagged as "intentional legacy".

### Phase 4 — Write canonical rules
For each canonical pattern: anatomy diagram, full state machine, all dimensions/colors/transitions, decision criteria for when to use, do/don't examples.
**Deliverable:** Every canonical has a complete locked spec + memory file.

### Phase 5 — Document variations with rationale
For each variation: what differs, why it differs, when to use it instead of the canonical, where it's used.
**Deliverable:** Every variation has a row in the parent canonical's variant table.

### Phase 6 — Usage guidance
For overlapping patterns: "when do I use Btn Back vs profile-back vs kyc-back-btn?" — clear decision tree.
**Deliverable:** Decision trees added to relevant sections.

### Phase 7 — New component template + workflow
Template for proposing new components. Workflow: prototype → propose in playground → 3+ usage check → promotion to canonical → memory file.
**Deliverable:** Add new component playground section.

### Phase 8 — Living maintenance
Set up periodic audit (quarterly), inconsistency tracker, version log on the doc itself.
**Deliverable:** Doc footer with version + last-audit-date.

---

## 3. What Phase 1 specifically covers

Going file by file through:
- `record.html` (most patterns — 40+ components)
- `profile.html` (avatars, dropdowns, KYC steps)
- `family-tree.html` (tree-specific pads)
- `family.html` (relationship cards)
- `vault.html` (analytics)
- `assets.html` (asset tiles + dropdowns)
- `family-timeline.html` (timeline entries)
- `post-loss-*.html` (post-loss flow specifics)
- `mobile-dashboard.html` (mobile patterns)
- `print.html` + `print/p*.html` (print-specific avatars and cards)
- `partials/card-*.html` (reusable card partials)
- `onboarding/*.html` (onboarding canon)
- `_shared.css` and `onboarding/_onboarding.css` as ground truth

For each component instance found:
- CSS class
- Page-absolute or container-relative position
- Dimensions
- Background / border / radius / shadow / blur
- Typography for each text element inside it
- All states (default / hover / focus / active / disabled / error / open / archived)
- Transitions (property, duration, easing)
- Children structure
- JS behavior (if any)
- Memory file reference (if locked)
- Where else used (file list)
- Variations found (with delta)

---

## 4. Arrow Button — case study driving this plan

User provided two reference files:
- `~/Desktop/arrow_button_builder.html` — interactive builder with palette of 11 brand colors + 5 default-state element pickers + 4 hover-state element pickers
- `~/Desktop/preview_buttons (1).html` — three production variants:
  1. `.ei-save-btn-wrap` — Save in card (light glass context, 126×60 for "Save")
  2. `.plan-strip-right` — Upgrade/Manage/Take Over (colored bar context, 147–162px)
  3. `.unsaved-save-btn` — Save in popup (destructive context, 124×60 red)

The arrow button system has a **shared structural formula** (label_w+10/30/90) but **context-dependent color palette** that's encoded by:
- Card light: black content, white pill on hover
- Colored bar: white content, white pill on hover with text becoming var(--plan-color)
- Popup destructive: red content, red pill on hover

This proves that for every "button family", we need:
1. The canonical formula (positions, transitions)
2. The context variants (color palettes per surface)
3. The decision tree (which variant for which surface)
4. The interactive builder reference (where the user prototyped it)

This pattern (`shared formula × context palette × decision tree × builder reference`) becomes the **template** for documenting every button family in Phase 4.

---

## Acceptance criteria for "done"

- [ ] Every HTML file in PlanAfter-Prototype has been read line by line
- [ ] Every component instance has been catalogued
- [ ] Every unique visual pattern has a canonical section with live demo
- [ ] Every variation has a row in the parent canonical's variation table
- [ ] Every inconsistency has a decision logged (canonical / intentional legacy / variation)
- [ ] Every locked pattern has a memory file
- [ ] The doc opens at the right scroll position when you click a sidebar link
- [ ] Every demo box renders the actual canonical CSS (not a mock-up that drifts from real code)
- [ ] A new developer (or AI agent) can build a brand new screen using ONLY this doc — no need to grep the codebase

---

## Phase 1 status

**Audited so far:** record.html, profile.html, family-tree.html, vault.html, assets.html
**Pending:** family.html, family-timeline.html, post-loss-*.html (4 files), mobile-dashboard.html, print.html + print/*, partials/*, contribute.html
**Findings to date:** 8 deep patterns + 6 inconsistencies (added to design-system.html)
**Still missing:** Arrow Button family fully documented (3 variants + builder + decision tree), pad-in-pad-in-pad with all nesting examples, font-by-element matrix, full state machines for every interactive component, all "+ Add X" variants visually, all life dot variations, family tree tree-canvas pads (.ftree-card-canvas, lines, hover halo), mobile breakpoint variations, print-specific patterns
