# Life Story tab v2 — rebuild spec

Written 2026-07-30. Merges: the **approved** Life Fact architecture (session 2026-07-20, never
built), the Reflections lexicon canon (2026-07-27), Violetka's new origin rule (2026-07-30), and the
Brand Book surface language. **Not built yet — this is the spec to confirm.**

---

## 1. The origin rule (new, 2026-07-30)

Where a Reflection or a Dream & Aspiration is *authored* depends on whose record it is:

| Record | Milestones / moments | Reflections | Dreams & Aspirations |
|---|---|---|---|
| **My Profile** (Plan Owner) | authored here, and derived from fields + milestone entries | **come from My Plan** (Emotional Legacy) — Life Story only *shows* them | **come from My Plan** (Goals & Aspirations) — Life Story only *shows* them |
| **Family member / pet record** | authored here | **authored here**, in the Life Story tab | **authored here**, in the Life Story tab |

Rationale: the Plan Owner already has authoring surfaces for their own reflections and dreams inside
My Plan; duplicating them would create two authors for one truth. For a family member there is no
such surface — the Plan Owner writes *about* them from their record.

**Consequence for the UI:** the Life Story tab's "add" affordances are conditional:
- My Profile → `+ Add New Life Moment` only. Reflections and Dreams appear as read cards with a
  quiet "From: My Plan → Emotional Legacy / Goals & Aspirations" source chip, editable at source.
- Family member → three add affordances: `Life Moment` · `Reflection` · `Dream & Aspiration`.

---

## 2. The model (approved 2026-07-20, unchanged)

One **Life Fact** per (person × fact), many sources merged — never a second moment for the same fact.

- Key: `born:sj` · `married:sj:john` · `graduated:sj:harvard` · `started:sj:jnj`
- Source priority: (1) structured fields **own the date** (DOB, relationship dates) → (2) milestone
  entries attach to the fact (document, media, detail) → (3) manual moments
- Date conflict: the field wins; a soft hint in edit, never a silent overwrite
- Backfill: an entry with a date and no field offers "Set as Date of Birth?" → Approve writes it

A manual moment **is an entry** (`cardKey: 'lifestory'`) — so it inherits media → Album, ⋯ Ask to
contribute, Share and Info for free.

---

## 3. Surfaces — the brand language applied

The tab is a chronological stream of **moment cards** with year markers. Now dressed in the Brand
Book's tinted card language (`.brand-surface`, added to `_shared.css` 2026-07-30):

| Card type | Tint | Why (brand semantics) |
|---|---|---|
| Life moment | none — canonical glass | the everyday spine of the story |
| Reflection | **Blush Pink** `#F4C2C2` | empathy, care, human connection |
| Dream & Aspiration | **Sand Beige** `#E5D7BA` | warmth, grounding, supportive |
| Loss / remembrance moment | **Soft Lavender** `#A391B9` | calm, reflection |
| Year marker | plain | structure, not decoration |

Each card: `.brand-medallion` (white circle + thin-line brand icon) · `.brand-title` in Source Serif
4 · `.brand-rule` in the tint · body in Inter `#888888` · then the entry's own media gallery, linked
people avatars, the "From: <entry> → View Source" chip and the ⋯ menu.

Restraint rules from the book apply: **Be Soft · Be Restrained** — one tinted card per meaning, never
a rainbow; the stream stays mostly white so the tinted cards read as moments that matter.

Article- and step-style editorial cards (photo + serif title) are used for the **Story** long-form
view, matching "Planning for peace of mind" in the book.

---

## 4. The three forms

All three are the canonical entry shell (`.entry-form-wrap`, 600 edge-to-edge, padding 30/100,
`.ef-form-close`, `.ee-input-row` fields, arrow Save) — no new form language.

**A. Add New Life Moment**
`Title*` · `Moment Type` (Birth · Wedding · Anniversary · Graduation · Career · New Home · Travel ·
Family Moment · Loss & Remembrance · Other→custom) · `Date` (canonical Y/M/D) · `Place` ·
**The Story** (`.ee-pad` textarea — the heart, replaces Notes) · Photos & Videos · People & Contacts.

**B. Reflection** (family-member records only)
The lexicon surface, not a questionnaire: theme tabs → one waiting question → answer pad → "Another
question · Write my own · Ask someone this" → optional media / "Lock until a future year"
(canonical Y/M/D → `Unlock On`) → Save.

**C. Dream & Aspiration** (family-member records only)
Canonical ANEF entry form: `Title*` · `Type` · `Time horizon` · `The Story` · media · people.

---

## 5. Edit model

- A **derived** moment (from a field or a milestone entry) has no Delete. Its ⋯ menu is:
  **Edit → opens the source** · View Source · Hide from this Life Story (local, canonical).
- A **manual** moment is an entry: Edit opens it inline in the canonical entry form; Delete goes
  through the canonical destructive popup.
- Editing a date that conflicts with a structured field shows the soft hint, never overwrites.

---

## 6. Which moments reach Overview

**Open decision.** Options:
1. The **pinned** moments only (explicit user choice, ⋯ → Pin to Overview) — predictable, no magic.
2. The **latest N** by date — automatic, but arbitrary.
3. **Life-defining types only** (Birth · Wedding · Graduation · Career · New Home) — meaningful but
   opinionated, and wrong for a Loss moment that matters most.

Recommendation: **1 + a sensible default** — pin nothing at first; Overview shows the three most
recent moments until the user pins, then pins win. Needs Violetka's decision before build.

---

## 7. Build order

1. Life Fact engine (`PA.lifeFacts`) — merge fields + milestone entries + manual
2. Stream render with the brand surfaces + year markers + ⋯ menus
3. Add New Life Moment form (lifestory entry type)
4. Reflection + Dream forms on family-member records, with the origin rule gating them
5. Album metadata + dataURL persistence
6. Suggestion backfill ("Set as Date of Birth?")

## 8. Decisions needed

1. **Overview rule** — pinned, latest-3, or type-based? (§6)
2. **Tints** — is the mapping in §3 right, or should Reflections be Lavender and Dreams Pink?
3. **Pets** — do pet records get Reflections and Dreams too, or only moments?
4. **Deceased family member** — does the Life Story tab merge with the Memorial tab's Life/Stories,
   or stay separate surfaces?
