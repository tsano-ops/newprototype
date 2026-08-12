# Field Component — Build-Ready Contract

**Purpose:** the single source of truth for building ANY field. The classes below have 15–24 context-scoped definitions each in `_shared.css`; this doc states which values are canonical, which context overrides are legitimate, and the exact numbers per state. **Build from this — do not read the CSS and guess which override wins.**

Extracted + verified from `_shared.css` base rules and profile.html (Essential Info = the eталон) on 2026-07-09.

---

## The two modes × two viewports

|  | READ (display) | EDIT (input) |
|---|---|---|
| **Desktop** | value+label facts | input wrap + label |
| **Mobile (≤767)** | same fonts, full-width, stacked | same fonts, full-width, stacked |

**Golden rule (mobile):** fonts are **1:1 with desktop** — never shrink. Only horizontal margins flex (content inset 100 → 19/20). A field alone on its row runs the FULL content width in both viewports.

---

## READ MODE — display a stored value

### A) Plain fact (no frame) — DEFAULT
Use for every fact in a record (DOB, citizenship, marital status…).
| Element | Class | Spec |
|---|---|---|
| Value | `.data-value` | **600 16/24**, `#000`, opacity **1** |
| Label (below) | `.data-label` | **400 12/15**, `#000`, opacity **0.5**, `margin-top: 4` |
| Fact grid | `.set-factrow` (Settings) / `fieldrow` | **2-col grid** `repeat(2,minmax(0,1fr))`, gap **20 / 50**, inset **20**, `margin-bottom: 20` |

**Two facts never share a row as flex** (they drift) — always the 2-col grid so column 2 lands on a shared vertical.

### B) Framed value (pad) — for a SINGLE headline value (name, login e-mail)
| Element | Class | Spec |
|---|---|---|
| Pad | `.ee-pad` | border **1px rgba(0,0,0,0.16)**, radius **20**, padding **20** (all sides), min-height **60**, `margin-bottom: 5` |
| Value inside | `.ee-pad-val` | **600 16/24**, `#000`, opacity 1 |
| Label below pad | `.ee-pad-below-lbl` | **400 12/15**, opacity **0.5**, `margin-top: 4`, `margin-bottom: 20`, padding-left 0 |

**Do NOT stuff a long value (e-mail, phone) into the 2-col fact grid** — it clips. A long single value = a `.ee-pad`, one under another.

---

## EDIT MODE — two input families (pick by element type)

Both produce **optical baseline 20** (the glyph baseline sits 20px above the underline — measured to the letters, NOT the text box).

### Family 1 — `.ee-input-wrap` (profile contenteditable fields, Essential Info edit)
| Element | Class | Spec |
|---|---|---|
| Wrap | `.ee-input-wrap` | **60h**, `align-items: flex-end`, padding **20 20 16**, border-bottom **1px rgba(0,0,0,0.14)** (→ `#000` on focus), transparent bg |
| Value | `.ee-input-value` | **600 16/24**, `#000`, no native chrome, `outline:none`, `caret:#000` |
| Label | `.ee-input-label` | **400 12/15**, opacity **0.5**, padding **0 20** |
| Row | `.ee-input-row` | `margin-bottom: 20`, `gap: 4` (wrap→label) — the row's gap owns the 4; label `margin-top: 0` inside it |

### Family 2 — `.ci-edit-input-wrap` (native `<input>`, Contact/Settings edit)
| Element | Class | Spec |
|---|---|---|
| Wrap | `.ci-edit-input-wrap` | **60h**, `align-items: flex-end`, padding **0 0 14**, border-bottom **1px rgba(0,0,0,0.14)** (→ `#000` on hover/focus) |
| Input | `.ci-edit-input-wrap input` | **600 16/24**, `#000`, padding **0 20**, no UA chrome |
| Label | `.ci-edit-label` | **400 12/15**, opacity **0.5**, `margin-top: 4`, padding-left **20** |
| Field | `.ci-edit-field` (Settings) | `margin-bottom: 20`, padding **0** (the wrap owns its 20 inset — row adds none: the double-inset bug) |

### Placeholder (both families) — LOCKED
- **400 16/24, `#000`, opacity 1** (a real example, not muted) — **hides on focus**. Password fields = ten dots `••••••••••`, never a label-duplicate.

### Picker / dropdown field
Same wrap + chevron (8×4 PNG `drop-arrow.png`; open = asset swap to `-active`, NEVER CSS rotate). Panel: white, radius 10, shadow `0 10px 30px rgba(0,0,0,0.16)`, options **weight 400→600 on hover, NO bg**, glass-thumb scrollbar 4px @0.2.

---

## Spacing scale (LOCKED — every field spacing comes from here)
| Between | Value |
|---|---|
| Consecutive field rows | **20** |
| Facts / groups / action rows | **20** |
| Notes (explanatory) | **10** (top) |
| Column gap — open fact grid | **50** |
| Column gap — bounded inputs sharing a row | **20** |
| Content inset (L/R) | **20** |
| Wrap → its label | **4** |

---

## Text hierarchy (Settings + records — LOCKED)
| Tier | Spec |
|---|---|
| Card title | 600 20/24 |
| Card subtitle / explanatory | 400 14/17 (@0.5 subtitle · @1 body) |
| Entry title / value / **toggle label** | **600 16** |
| Options / radio labels / list-row primary | 400 16 (radio→600 when selected) |
| Field label / quiet sub / list-row sub | 400 12/15 @0.5 |
| Right meta (grey values, "Always On") | 400 12/15 @0.5 |
| Inline action word | `.ci-inline-action` 12/15 (→600 on hover) |
| Destructive action | `.ap-cat-action` 600 13/17 `#B62818` |

---

## Button geometry (measured vs card edge — LOCKED)
| Button | Position |
|---|---|
| Save / arrow (`.ei-save-btn`) | **28** top · **30** from card edge · 30 bottom |
| Edit (pencil circle) | **11** from card edge |
| Secondary pill (`.ap-manage-roles-btn`) | 30-line |
| Add (`+` circle) | on the field zone (**100**) |
Action/edit rows are **full-bleed** (swallow the 100 inset) and add nothing — the button canon self-positions.

---

## Known LEGITIMATE context overrides (when the base changes on purpose)
These are the reason a class has 15–24 definitions. A builder must know them:
| Context | What changes | Why |
|---|---|---|
| `body.page-record-asset .rk-expand-body .ee-pad` | padding 20, full-bleed on mobile (`calc(100% + 40px)`, margin -20) | asset record pads stretch edge-to-edge |
| `.ci-edit-primary-box .ci-edit-field` | inset 120 (not 20) | primary box sits inside the 600 card with 100 padding → text at 120 |
| `#ci-phones` / `#ci-addresses` field rows | fixed widths (158/222 phone, 250/130 city-zip) | 2-3 fields sharing a row |
| Mobile `_mobile.css` `body:has(#page-profile)` | full-width, margins → 19 | mobile reflow (fonts stay 1:1) |
| `.tree-add-*` `.ee-input-row` | margin-top 14, thin underline | family-tree add form (bespoke) |

**Everything NOT in this table uses the base values above.**

---

## Build checklist (new field)
1. Read or edit? Plain fact or headline? → pick A/B (read) or Family 1/2 (edit).
2. Reuse the canonical class — never roll your own wrap.
3. Row container adds **no** horizontal padding (the wrap owns its 20 inset — double-inset bug).
4. Alone on a row → full content width. 2-3 sharing a row → fixed widths only.
5. Spacing from the scale table. Text from the hierarchy table.
6. Verify at desktop AND 390px — fonts identical, only margins flex.
7. Read + edit mode both.

---

## Open normalization (honest debt — not yet build-clean)
- `.ee-input-wrap` has **24** selector-blocks, `.ee-pad` **20**, `.ee-input-row` **15**. The base is clean; the overrides above are legitimate, but the sheer count means a mis-scoped rule can still surprise. **Next hardening pass:** consolidate the mobile + settings overrides into named modifier classes (`.ee-pad--asset`, `.ee-field--primary`) so context is explicit in the markup, not implied by ancestor selectors.
