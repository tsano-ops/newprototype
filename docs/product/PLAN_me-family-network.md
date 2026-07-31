# Finishing "Me, My Family & My Network" — proposed plan

Written 2026-07-30 after auditing the live code. Every "today" statement below was verified in the
repo or in the browser, not assumed.

---

## The structural fact that shapes the plan

`_shared.js:17130` routes **every** person to `record.html` (`sj` → `profile.html`). So the live
person surfaces are exactly two:

| Surface | Serves | Size |
|---|---|---|
| `profile.html` | My Profile (Plan Owner) | full |
| `record.html` | family member · pet · network contact (body classes switch the variant) | 9,187 lines |
| ~~`record-family.html`~~ · ~~`record-pet.html`~~ · ~~`record-network.html`~~ | **nothing routes here** — only `components.html` / `design-system.html` reference them | ~4,000 lines each |

The three per-type copies have already drifted: **no Life Status control, no Death Information
block, no Care Plan tab**. Anything we build now would have to be built four times, and the copies
would drift again. **Phase 0 exists to stop that.**

---

## Phase 0 — One person record (unblocks every later phase)

- Archive `record-family.html`, `record-pet.html`, `record-network.html` (git keeps them; the folder
  stays clean per the working-folder rule). Point `components.html` / `design-system.html` at
  `record.html` with the matching `?id=` so the type variants stay demoable.
- Keep `record.html` as the single person record with its variant body classes
  (`pa-record-pet`, network variant, `pa-deceased`, `pa-has-careplan`).
- **Decision needed from Violetka:** archive, or keep the three as design references?

## Phase 1 — The tab canon (given 2026-07-30)

| Tab | My Profile | Family member | Pet | Network contact |
|---|:--:|:--:|:--:|:--:|
| Overview | ● | ● | ● | ● |
| Documents | ● | ● | ● | ● |
| Album | ● | ● | ● | — |
| Life Story | ● | ● | — | — |
| Care Plan | when a plan exists | when a plan exists | when a plan exists | when a plan exists |
| Memorial | when deceased | when deceased | when deceased | when deceased |

Gaps found today:

- `profile.html` has **no Care Plan tab** at all.
- `record.html` shows **Album + Life Story for every variant** — must be gated off for network, and
  Life Story gated off for pets.
- The Care Plan tab is gated by `body.pa-has-careplan` (`_shared.css:30171`) but **nothing ever sets
  that class** — so it can never appear.
- Memorial gating is correct already (`record.html:5510`, deceased ⇒ `pa-deceased`).

Deliverable: one gating function that derives the visible tab set from `{recordType, isDeceased,
hasCarePlan}` — so the rule lives in one place instead of per-page markup.

## Phase 2 — Creation on the canonical form

The Add Record flow is built (mode → scope → cards, `docs/product/feature-specs/add-record-flow.md`),
but its **person branch uses a parallel field set** instead of the existing
`buildContactEditFormHtml`. That is the "two forms" trap that already bit us on Add Task.

Deliverable: the person step 3 renders the canonical form with presets (`presetDir`, `presetLayer1`,
`hideRelationshipType`, `isPetForm`, `saveOnclick`); Full Setup reveals its own sections one card at
a time. One person form, platform-wide.

## Phase 3 — Care Plan tab (the working surface)

Content is ready: `_data/postLossContent.js` — 200 steps and 281 article topics parsed from the
matrices (`docs/product/feature-specs/post-loss-content.md`).

Deliverable per spec §6.6:
- `pa-has-careplan` set when a plan exists for this person → the tab appears (closes Phase 1's gap)
- steps grouped under **Emotional · Practical · Legal & Administrative**
- Single Step Card: status dot + title + phase line + ⋯ menu (Mark as done · Pin · Remove from plan ·
  Assign · Add reminder), states Pending → Active → Done
- expand inline: description → optional sub-steps → Add New Entry (upload / location / notes)
- entry from the In-Memory message ("Create a Care Plan") and from Post-Loss Support

## Phase 4 — Directories and record polish

- My Family / My Network directory states: empty, single, many; the network group headings driven by
  the explicit `networkSubcategory` (already fixed) rather than keyword guessing.
- F&R card: add/edit/remove relationships from both sides, timeline milestones.
- Mobile pass 1:1 for every surface touched in phases 1–3.

## Phase 5 — Content and language

- The Practical and Legal matrices are **Bulgarian**; the UI is English. Needs a translation
  decision — content work, not build work.
- Legal & Admin has **no article topics** in the export (only long instructions per step).
- Article bodies do not exist anywhere yet; the matrices list topics only.

---

## Suggested order

**0 → 1 → 2 → 3**, then 4, with 5 running in parallel on your side (content).

Rationale: Phase 0 stops the 4× duplication; Phase 1 is small, visible and closes the canon you
just gave; Phase 2 removes the second person form before it grows roots; Phase 3 is the biggest
single piece of value and it now has real content behind it.
