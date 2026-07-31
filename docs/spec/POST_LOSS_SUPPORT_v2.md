# Post-Loss Support — Section Specification v2
### Product model · functionality · design · gap register

Written 2026-07-30. Supersedes nothing — it **restates** the section from Violetka's own documents
and adds the design layer (our components, our tokens, our tone), plus an honest audit of what the
prototype does today.

**Sources read** (Drive folder `16d-4kwa…`, Draft folder excluded per instruction; repo copies
verified identical):

| Document | Repo copy | Last modified |
|---|---|---|
| 6.1. POST-LOSS SUPPORT Directory PRD | `docs/spec/3_post_loss_support.md` | 2026-05-20 |
| PlanAfter_Obituary_Creation_PRD_Updated | pasted in full 2026-07-30 | 2026-05-28 |
| Memorial Page | `docs/spec/post-loss/Memorial Page.md` | 2026-05-04 |
| Legal & Practical Steps | `docs/spec/post-loss/Legal & Practical Steps.md` | 2026-06-24 |
| Content matrices (3 sheets) | `docs/spec/post-loss/CM_*.csv` → `_data/postLossContent.js` | exported 2026-07-14 |

---

## 0. The three mistakes this rewrite exists to correct

1. **The Care Plan belongs to the person who stays, not to the person who died.** It is only
   *anchored* to the deceased's record (§3.2 person-based). Never "a care plan for John" — it is
   Sarah's plan, built around her loss of John. Everything downstream (copy, hero zones, tab
   placement) follows from this.
2. **Record-keeping is not grief.** Marking a grandparent who died in 2007 as deceased is data
   entry. Condolences, post-loss offers and empathy surfaces belong to a *recent* loss.
3. **A condolence is not a product list.** Feature enumerations, bold runs and progress metrics do
   not belong in emotional surfaces (§6.1.7, §6.2.5.4, §6.5.8 all say this in different words).

---

## 1. What the section is

Post-Loss Support is one of the platform's three pillars, not a feature. It exists in two worlds:

| Path | Trigger | Who works in it | What it produces |
|---|---|---|---|
| **A — Personal loss** | The Plan Owner loses someone, at any time, no activation needed | Plan Owner | A **Personalized Care Plan for the Plan Owner**, anchored to the deceased's Person Record |
| **B — Activated plan** | The Plan Owner dies and their plan activates | Executor · Beneficiary · Contributor, each role-scoped | The environment the Plan Owner prepared, plus context the Executor adds about the real death |

**Key system rule (§3.2):** every plan is person-based. The deceased Person Record is the anchor for
the plan, the linked documents, the memorial content and the access logic. No abstract plans.

**Position:** top-level sidebar section, own directory page and local navigation, parallel to
My Plan — never nested under it. The dashboard is a *routing and orientation layer*; deep content
lives in the flows it points to.

---

## 2. Roles

| Capability | Plan Owner | Executor (post-activation) | Beneficiary | Contributor |
|---|:--:|:--:|:--:|:--:|
| Create / manage deceased records | ● | within scope | — | — |
| Create & edit a Care Plan | ● | continue, not create new | — | — |
| See all guidance systems | ● | ● | only what is shared | only assigned scope |
| Obituary & memorial tools | ● | if permitted | view if shared | suggest only |
| Assign tasks | ● | ● | — | — |
| Change visibility / publish | ● | only if granted | — | — |

Contributions never overwrite authoritative data — they are suggestions requiring approval.

---

## 3. Surface map (spec → page → status today)

| Spec | Surface | Today |
|---|---|---|
| §6.1 Greeting line | `post-loss.html` top line | exists, **hardcoded** to the active-plan state |
| §6.2 Hero / Loss Planner | `post-loss.html` `.pl-hero-card` | Zones A–E built; **only 2 of 7 states** (empty, single) |
| §6.2.7 Personalization flow | `post-loss-flow.html` | Q1–Q5 + confirmation present; **no step indicator**, not wired to records |
| §6.3 Active Loss Plans | `post-loss.html` | single-plan card only; no multi-plan list, no sorting |
| §6.5 Support & Guidance | `post-loss-directory.html` | Guided = demo content; **Browse = real data** (200 steps / 281 topics) since 2026-07-30 |
| §6.5.9 Single article | `post-loss-article.html` | demo article; not connected to the matrices |
| §6.6 Care Plan tab | `record.html` `[data-tab-content="careplan"]` | markup exists (empty + live, filters, expanded rows) but **`pa-has-careplan` is never set → the tab can never appear** |
| §6.4.4 Obituary | `post-loss-obituary.html` | builder exists; not audited against the Updated PRD |
| §6.4.5 Memorial | `post-loss-memorial.html`, `-create.html` | exist; not audited against the Memorial PRD |
| §5 Resources hub | `post-loss.html` article cards | demo cards |

---

## 4. Design contract for this section

Everything here is built from components we already own. No new card languages.

| Need | Canonical component | Tokens |
|---|---|---|
| Any content card | glass card | `rgba(255,255,255,0.45–0.5)` · blur 10 · radius 30 · `0 10 30 @0.08` · 1px `#FFF` |
| Content column | the 600 middle column law | content inset **100**, text at **120**; mobile 30/20 |
| Primary action | arrow button `.ei-save-btn-wrap` | auto-measured, white hover pill, 30 from the card edge |
| Secondary action | ghost pill `.par-skip` | h60 · r30 · 1px `rgba(0,0,0,0.14)`, solidifies to white on hover |
| Choice | `.ei-radio-item` | 215×50 · r25 · selected = white @0.33 + 10px dot + label 600 |
| Field | `.ee-input-row` | value 600 16/20 · label 400 12/15 @0.5 at 120 · required = red `*` **before** the text |
| Date | Y/M/D triggers | placeholders `Year · Month · Day`, ONE label below the row |
| Expand / collapse | 8×4 drop-arrow | **asset swap**, never a CSS rotate |
| Dropdown panel | `.ee-field-dropdown` | solid white, opens 10 below the underline, left-aligned rows |
| Confirmation / message | `.unsaved-popup` pad | 600 wide for memorial flavour; `is-info` = no warning triangle, no red action |
| Empathy | `.pa-empathy-callout` language | heart outline 20×18 + **`#B62818`** (never the alert red `#FF0000` for text) |
| Progress | glow bar | 4px · track `rgba(0,0,0,0.08)` · fill + inset white + 6px glow |
| Status | platform status colours | Active `#61C553` · Pending `#FF9500` · Deceased / urgent `#FF2C55` |

**Tone rules that override visual habits** (§6.1.7, §6.5.8, §6.6.5): orient, don't instruct · no
exclamation marks · no urgency verbs · no counts, deadlines or streaks in emotional surfaces ·
progress is secondary information, never a performance frame · nothing sounds like case management.

---

## 5. Sub-section specifications

### 5.1 Greeting line (§6.1)

One line of text, first element in the content column. No icon, no avatar, no badge, no CTA.
Type: `500 24/33 'Source Serif 4'` (as built) — the only serif line on the page, which is what makes
it read as a person speaking rather than a page title.

States — **must be derived, not hardcoded**:

| Condition | Line |
|---|---|
| No active plan | "We're here to help you through this, [Name]." |
| ≥1 active plan | "You're not alone in this, [Name]." |
| Invited user, post-activation | "[Deceased] prepared some things for you." |
| Executor post-activation | as above, or "We've gathered what may help you next." |

**Gap:** hardcoded to the second line today.

### 5.2 Hero — Loss Planner (§6.2)

The section's control layer. Five zones, top of the column, highest visual priority:

- **A — Identity:** "Active care plan for" + avatar (canonical 60, with life dot) + name +
  relationship + "Linked to Person Record". Answers *who is this about*.
- **B — Phase & time:** phase chip (`Immediate · Early Days · First Weeks · Ongoing`) + a humane time
  line ("3 days since John passed"). No countdowns.
- **C — Progress:** "3 of 24 steps done" + a quiet glow bar. Secondary by design.
- **D — Priority preview:** 2–3 items, role-filtered, urgency shown but never dramatized.
- **E — Action:** exactly one dominant CTA per state.

Seven states — **five are missing today**: empty ✓, single ✓, multiple ✗, paused/incomplete ✗,
executor ✗, beneficiary ✗, contributor ✗.

Empty state copy is fixed by the spec: headline "Create Your Personalized Care Plan", body "Tell us
about your loss so we can guide you through this.", CTA "Start →", secondary "Learn about Post-Loss
Support".

### 5.3 Personalization flow (§6.2.7)

Five questions, one at a time, in a focused central panel; the rest of the UI recedes.

| Q | Field | Required | Effect |
|---|---|:--:|---|
| 1 Who did you lose? | single-select | ● | sets the support track and filters Q2 |
| 2 Select the specific person | searchable select + inline create | ● | **anchors the plan**; sets the record deceased, activates Date of Death, reveals the Memorial tab |
| 3 Date of death | Y/M/D | ● | phase: 0–72h Immediate · 3–14d Early Days · 2w–3m First Weeks · 3m+ Ongoing |
| 4 What happened? | radio | ● | illness → caregiver-aware · sudden → trauma-aware · still preparing → preparation mode |
| 5 How are you feeling? | multi-select | ≥1 | which support is foregrounded first |

Confirmation: "Your Care Plan is ready." + generated summary bullets + "You can adjust this at any
time from plan settings." + "See Your Plan →".

Design: our canonical field atoms; step indicator "Step 1 of 5" quiet at the top; primary CTA fixed
in place, disabled until valid, never urgent wording.

**Gaps:** no step indicator; not wired to Person Records; Q2's automatic effects (deceased status,
memorial tab, plan link) not implemented.

### 5.4 Active Loss Plans (§6.3)

- **Single:** one card — person identity, phase, 2–3 priorities, quiet progress, "Continue Plan →"
  which routes to that person's **Care Plan tab**.
- **Multiple:** "Care Plans Overview", max 3–4 rows without scroll, each row = person · relationship ·
  phase · urgency, "View Plan →". Sorted by urgency → phase → activity → completed. Must read like
  calm member cards, never a case queue.
- **Paused / incomplete:** acknowledges setup is unfinished, offers "Resume Setup"; never shames.

### 5.5 Support & Guidance (§6.5, §6.6 source layer)

Three step systems — **Emotional · Practical · Legal & Administrative** — are the source layer;
selected steps flow into a person's Care Plan.

Content is now real: `_data/postLossContent.js` (generated by `docs/spec/post-loss/build_content.py`)
— **26 sections · 200 steps · 281 article topics**. Legal & Admin has instructions per step and no
article topics, because the export's article column is empty. Practical and Legal are in Bulgarian.

- **Guided mode (default):** one resource at a time + framing line + Previous / Skip / Next. Skipping
  must feel acceptable. **Gap: still demo content.**
- **Browse mode:** filters (loss type · what I'm feeling · format) + category grid with counts,
  expandable. **Built 2026-07-30** on the real matrices, three collapsed levels, canonical chevrons.
  **Gap: the three filters are not wired to the data yet.**
- **Reassurance layer:** collapsible "What's Being Taken Care Of", Browse mode only, never inside
  Guided.
- **Single article (§6.5.9):** header (back · title · subtitle · category · read time · relevance),
  scrollable body, fixed-bottom "More articles like this" (3), action column Save · Share · ⋯ (Add to
  Care Plan · Mark as read · Report issue). **Gap: not connected to the matrices; no article bodies
  exist anywhere yet.**

### 5.6 Care Plan tab (§6.6) — the working surface

Appears inside the person record **only when a plan exists** for that person. One integrated view,
grouped by support type — never separate internal tabs:

```
Intro text
Utility row: select · remove · archive · search
── Emotional Support ──        step cards
── Practical Support ──        step cards
── Legal & Administrative ──   step cards
```

**Single Step Card** — deliberately minimal: status indicator · step title · **phase line only**
(`0–72 hours`, `First 2 weeks`) · ⋯ menu · pin and done icons. Nothing else on the card face.

States: **Pending** (added, not yet opened) → **Active** (opens automatically when the user expands
it) → **Done** (only ever set manually).

⋯ menu: Mark as done · Pin · Remove from plan (→ archived: moves to the bottom, more transparent —
never deleted from the source system) · Assign (Contributor/Executor) · Add reminder.

**Expanded step** — inline dropdown, never navigation, revealed in this order:
1. step description (what it means, why it matters),
2. optional sub-steps, each individually collapsible,
3. **Add New Entry** flow last: Location of the original (dropdown + conditional "Please specify" /
   "Add link") → Location details → upload dropzone (dual action: Upload File | Drag and Drop, white
   circle appears behind the icon on hover, label shifts right, 120–150ms ease-out) → uploaded file
   rows with delete confirmation → AES-256 security note → Notes & Instructions → Save (disabled
   until valid) / Cancel with the canonical unsaved-changes popup.

**Gap:** the tab is gated on `body.pa-has-careplan`, which nothing sets — so the tab is unreachable
today. Fix belongs with the plan-creation logic (§5.3 Q2).

### 5.7 Obituary (Updated PRD)

Guided builder, never a blank editor, always linked to a deceased Person Record. Thirteen steps:
access validation → entry context → identify/confirm person → confirm passing details → template →
identity & basics → birth/passing review → story intake (write myself · guided prompts · generate
draft) → optional modules (family · service · donations · media) → **draft review with tone/length
assistant and saved drafts** → publishing options → preview → publish confirmation → post-publication
management.

Plan gating: Basic = create, edit, preview, private and invite-only publishing, 2 templates, download
text. Premium = full template library, shared link, public obituary URL, public memorial page.
Locked Premium options are visible but never block the Basic path, and no draft content is lost
through an upgrade attempt.

Data rule: the obituary keeps its **own identity snapshot**; it never silently overwrites canonical
Person Record data. Conflicts offer: use obituary value only (default) · update person record · use
person record value.

### 5.8 Memorial page (Memorial PRD)

Sibling tool, same deceased-record anchor, different job: ongoing remembrance. Hero header (portrait,
"In memory of", dates, remembrance line) · primary actions (Add a Memory · Sign the Guest Book ·
Share · Follow · Add Photos · Donate) · obituary/tribute section · guest book & memory wall with
moderation · photos & media · service info with its own visibility · contribution & moderation
settings · follow/share/support layer. Draft → private shared → published → managed ongoing.

Must feel dignified and spacious; must not read as a social profile or an engagement surface.

### 5.9 Resources & Learning Hub (§5)

Articles, guides, webinars, external resources. Supports exploration beyond the structured steps.
Today: demo cards on the dashboard.

---

## 6. Cross-cutting

- **Entry into Path A from a record:** marking a person deceased and saving is the moment the offer
  appears — as the post-save In Memory message, only for a loss within the last 12 months, carrying
  the person anchor to `post-loss.html?person=<id>`. Never inline inside the edit form.
- **Empty states** everywhere must invite, not shame, and never expose skeleton dashboards.
- **Notifications** (§17 of the Obituary PRD, §6.x elsewhere) — invite to review, contributor invite,
  published, suggestion submitted, unpublished.
- **Entitlement** — obituary and memorial have explicit Basic/Premium tables. **The Care Plan itself
  has no entitlement rule in any document** — open question below.
- **Audit** — every state-changing action logs an event; audit is visible only to the Plan Owner.

---

## 7. Gap register (priority order)

| # | Gap | Where | Size |
|---|---|---|---|
| 1 | `pa-has-careplan` is never set → the Care Plan tab can never appear | `record.html` + plan creation | S |
| 2 | Care Plan tab content is demo; needs the real grouped steps, states and ⋯ menu | `record.html` §6.6 | L |
| 3 | Personalization flow not wired: no step indicator, no record anchoring, no Q2 side-effects | `post-loss-flow.html` | M |
| 4 | Hero states: multiple · paused · executor · beneficiary · contributor missing | `post-loss.html` | M |
| 5 | Greeting line hardcoded | `post-loss.html` | S |
| 6 | Guided mode still demo content; Browse filters not wired to the data | `post-loss-directory.html` | M |
| 7 | Article page not connected to the matrices; **no article bodies exist** | `post-loss-article.html` | content |
| 8 | Active Loss Plans: no multi-plan list or sorting | `post-loss.html` | M |
| 9 | Obituary + Memorial builders not audited against their PRDs | two pages | L |
| 10 | Practical + Legal content is Bulgarian; UI is English | content | content |

---

## 8. Open questions (blocking correct design, not code)

1. **Can a Care Plan exist before a death?** Q4 offers "Still preparing", which implies yes — but
   §3.1 Path A says the flow marks the person deceased. Which wins?
2. **Path B ownership:** when the Plan Owner dies, does their *own* record gain the Care Plan tab
   that the Executor works in, or does each invited person get their own plan?
3. **Does My Profile ever show a Care Plan tab?** (Your tab canon lists it; it only makes sense
   post-activation.)
4. **Is the Care Plan gated by plan tier?** Obituary and memorial have explicit Basic/Premium rules;
   the Care Plan has none in any document.
5. **Language:** do Practical and Legal ship in Bulgarian first, or wait for English?
