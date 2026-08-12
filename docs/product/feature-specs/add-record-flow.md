# Add Record — creating a record from a general category

Status: **BUILT 2026-07-30** — `_data/recordSchema.js` + `_data/addRecord.js` + `.par-*` in
`_shared.css`; wired on `assets.html`, `family.html`, `network.html`. Awaiting review.

## 0. How it opens (corrected 2026-07-30 after Violetka's review)

**The form is NOT a modal over the dashboard.** It expands **downward, in place**, inside the 600
middle column — canonical Entry-Creation-Form-Card behaviour. The sidebar, the tiles above and the
AI panel stay untouched and unblurred. The card opens where the trigger is:

| Trigger | Card opens |
|---|---|
| dashed "Add Asset" CTA (All Active grid, bottom) | in place — its line + plus hide, the card takes their slot |
| "+" in the List View / All Active tabs row | at the top of the visible view, right under the tabs |
| `#fmAddBtn` "Add Family Member" (family.html) | in place — `.fm-add-row` hides, the label stays |
| "Add Contact" (network.html ⋯ menu) | right after the rendered directory |

XD-exact geometry of the pad (from the XD inspector, card-relative):
pad 600 wide · padding 50 top / 100 sides / 30 bottom · radius 30 · `rgba(255,255,255,0.5)` +
blur 10 + 1px #FFF + shadow `0 10 30 @0.08` · white→transparent gradient over the top 160 ·
close ⊗ 20×20 grey `Cancel.png` @0.5 at 20/20 · title `600 20/24` at y 50 · subtitle
`400 16/20 @0.5` at y 84 · radio pill 215×50 r25 white@0.33 at y 134, ring 20 + 1px, dot 10,
label `600 16/24` when selected · helper line `400 12/15 @0.5` 10 below the pill · next option
10 below that · Continue arrow-button 30 from the right edge and 30 from the bottom.
Verified in-browser: every value within 1px of XD.
XD source: Assets & Liabilities → Add Asset (10 screens supplied 2026-07-30)
Content source of truth: `docs/spec/my_plan_taxonomy.md` + `docs/spec/asset-records/*.txt` (16 subcategory specs)

---

## 1. The problem this solves

Every directory in the platform can be entered at four different altitudes:

| Altitude | Example entry point | What the system already knows |
|---|---|---|
| **General** | Assets & Liabilities page, bottom "Add Asset" CTA, dashboard, AI, global search | nothing |
| **Pane** | "Your Assets" `+` / "Your Liabilities" `+` | type (Asset \| Liability) |
| **Category** | section head "Financial Accounts & Instruments" | type + category |
| **Subcategory** | "+ Add New Bank Account" inside an open subcategory | type + category + subcategory |

A record cannot be written until the leaf (subcategory) is known — the leaf decides the field set.
**Rule: the Add flow asks only what the entry point could not tell it.** Nothing more, nothing less.

## 2. Current state (verified 2026-07-30)

- `window.openAddAssetForm()` is called from 3 places in `assets.html` (lines 801, 899, 981) and is **never defined** → the `+` and the "Add Asset" CTA are dead. Green field, no legacy trap.
- The Quick/Full chooser shell already exists for people: `.fm-addmodal` (`_shared.js` ~29665–30100, `_shared.css` ~33441+). Its chrome deviates from LOCKED patterns (see §7).
- The person quick-create form is the architecture to copy: `buildContactEditFormHtml(person, options)` — ONE form, option flags decide what is hidden/pre-filled (`hideDirectoryPill`, `presetDir`, `presetLayer1`, `presetLayer2`, `hideRelationshipType`, `startExpanded`, `isPetForm`, `saveOnclick`).
- Entries already have `anef-category-picker` — same idea, third implementation.
- Asset taxonomy exists in `docs/spec/my_plan_taxonomy.md` and as static HTML in `assets.html` (13 categories / ~60 subcategories) but **not as data**. Per-subcategory field sets exist only as prose in `docs/spec/asset-records/*.txt`.
- The Full Setup meta rows already exist verbatim in `onboarding/success.html` (`.suc-item` / `.suc-row-icon` / `.suc-row-text`, clock + info SVG 21.5×21.5, stroke #000 1.5).

## 3. The model — person ↔ asset are the same shape

| People record | Asset / Liability record |
|---|---|
| Directory: Family / Network | Type: Asset / Liability |
| Relationship Type (Layer 1) | Category (Layer 1) |
| Specific Role (Layer 2) | Subcategory (Layer 2) |
| field set identical for every role | **field set depends on Layer 2** |

That last row is the only real difference, and it is why the scope picker must be its own step
*before* the fields (the XD screens confirm exactly this), whereas for a person the pickers can
live inside the single form.

## 4. The flow

### Step 1 — Mode
Card: title `Add Asset` (dynamic: Add Liability / Add Family Member / Add Document …),
subtitle `Choose Add Option`, two canonical radio pills:

- `Quick Add` → helper line `You can add only the most important data.`
- `Full Setup` → helper line `Add with Guidance and Details.`

Helper line renders **only under the selected option**. Nothing is pre-selected; `Continue` is
disabled (opacity 0.33) until a mode is picked. `Continue` = canonical arrow-button (label +
dash + circle, white pill on hover).

Skip Step 1 when the entry point is already mode-specific (a "Quick Add" affordance).

### Step 2 — Scope (the general-category resolver)
Same pad, two content flavours:

**Quick Add flavour** — title `Quick Add`, intro:
> Add only the basics now - you can return anytime.
> Even a few details today protect your loved ones from confusion later.

**Full Setup flavour** — title `Add Asset`, subtitle:
> Add detailed information to create new asset in just a few steps. You can save and return anytime.

plus the two meta rows (icons reused from `onboarding/success.html`):
- 🕐 the time estimate — **computed from the leaf's real field set, not a copied constant**
  (Violetka 2026-07-30). Per-field seconds: text/number/select 10 · date 12 · money 15 ·
  contact/image/upload 20 · notes 25 · radio 5 · +8 per card for reading its guidance. Result is
  rounded to an `N-(N+1) minutes` range, or "about a minute" under 90s. Current values:
  Bank Accounts 5-6 · Mortgage 5-6 · Real Estate 4-5 · Car 4-5 · Pet 3-4 · family member 2-3 ·
  network contact 2-3. Before the leaf is picked the row reads "A few minutes — the exact fields
  depend on what you pick below".
- ⓘ `You can always update this information later`

Both flavours then show the resolver rows, canonical `.ee-input-row` dropdowns — value
`600 16/20` at x 120, underline across the full 400 column, label `400 12/15 @0.5` under it,
drop-arrow 8×4 at right 20 (**no ⓘ on these two rows — XD**), panel = canonical
`.ee-field-dropdown` (solid white, opens 10 below the underline, spans the 400 column, chevron
swaps to the active asset and the underline goes black while open):

1. `Select Category Type` — label `Choose Category`
2. `Select Subcategory Type` — label `Choose Subcategory` — **disabled until a category is picked**

`Continue` disabled until both are resolved.

**Altitude behaviour (the core rule):**

| Entry altitude | Step 2 shows |
|---|---|
| General | Category + Subcategory |
| Pane | Category + Subcategory (title says Add Asset / Add Liability) |
| Category | Subcategory only (the known category shows as a caption line) |
| Subcategory | **Step 2 skipped entirely** → straight to Step 3 |

What is asked depends on what the **entry point** locked (`lockCategory` / `lockSub`), never on
what the user has already picked — otherwise the row would vanish the moment it was used and the
choice could not be changed. family.html therefore shows only "Choose Subcategory"; the assets
page shows both and both stay changeable.

### Step 3a — Quick Add form
Contextual to the resolved leaf. For `Financial Accounts & Instruments → Bank Accounts` (XD +
`docs/spec/asset-records/3.1.2.1.1. Bank Accounts.txt`):

- guidance paragraph = the leaf's **Basic Info "Expanded"** copy from its spec:
  > The details you enter here feed directly into your Net Worth overview, connect to inheritance templates, and ensure executors later see the correct account information in one place.
- `Add Specific Image` — two-circle avatar add-state
- `Item Name` *
- `Bank Name` *
- `Select Account Type` * (Current · Savings · Joint · Other)
- `Account Number` — placeholder `IBAN / Account Number`
- `Currency` (EUR first, then BGN, then alphabetical) + `Current Balance` — one row, two fields
- section label `People & Contacts` → `Select Contact` (label `Link Related People`)
- `Add any important information.` textarea (label `Notes & Instructions`)
- `Save` = arrow-button

Every field carries the canonical ⓘ with the tooltip text from its spec row.

### Person Basic Info — required fields
`* First Name` · `* Family Name` (pets: `* Pet Name` only) · `* Specific Role` (the list comes from
the group picked in Step 2) · `* Date of Birth` (required — it drives age, birthdays, reminders and
the family tree) · Life Status. Required = canonical red `<span class="ee-input-required">*</span>`
BEFORE the label text. The Y/M/D columns share ONE label below the row; a blocked Save marks the
empty date columns with the canonical error underline, never refuses silently.

### Life Status = Deceased → the canonical Death Information block
(person records; reveals inside Basic Info, from `record.html` `.ei-death-edit.pa-deceased-only`, line 1621+)

Life Status itself is the canonical 3-option group: **Living · Deceased · Unknown** (Unknown is the
honest answer for an old relative whose date nobody remembers — it asks for nothing further).

**No empathy callout and no Post-Loss CTA at creation** (Violetka 2026-07-30: „може да е за стар
роднина, който е починал отдавна"). Creating a record that is already deceased is usually an old
relative — condolences there would be wrong. The empathy block belongs to the moment the status
*changes* on an existing record (Update Life Status), which is the actual moment of loss.
Only the factual fields appear:

1. **Date of Death \*** — Y/M/D pickers; the ONLY required field of the block
3. **Place of Death** — `e.g. Brighton, United Kingdom`
4. **Cause of Death** — Natural Causes · Illness · Accident · Heart Failure · Unknown · Other
   → **Specify Cause** appears only for Other
5. **Burial / Cemetery Location** — `e.g. Brighton Borough Cemetery`
6. **Additional Notes** — "Record anything that feels meaningful or helpful for the family."

**Marking Deceased stages, it does not commit** (Violetka 2026-07-30: „нека да попълва датата на
маркиране, но докато не се запази нищо не се сменя"). Marking Deceased opens the death block and
pre-fills **today** in the Date of Death picker as a sensible default — but that is a suggestion on
screen, not a fact in the record. Life status, date, place, cause, burial and notes all collect in
`window.__paPendingDeath` and reach the person only through `paCommitPendingDeath()`, called by
`saveEssentialInfo()`. Until Save: the person stays as they were, the life dot stays green, no
In-Memory styling anywhere, nothing is persisted. Leaving edit mode or pressing "Don't Save" calls
`paDiscardPendingDeath()`, which throws the staged values away and restores the UI.

Before this, every keystroke and every radio click mutated the record and autosaved instantly —
which is why a half-finished status change was already true everywhere in the plan.

**Same rule on the record page.** Changing Life Status → Deceased inside Essential Info also shows
the empathy banner ONLY while the entered Date of Death is within the last 12 months
(`body.pa-recent-loss`, maintained by `paSyncLossRecency()` in `_shared.js` and re-evaluated on every
life-status change and **every single Y/M/D pick**). Recency reads the LIVE picker state
(`paGetDodParts()`), not the hidden input: that input is only written once all three parts are set,
so choosing just the year left the prefilled "today" in place and the condolences stayed on screen.
An incomplete date counts as recent only while the chosen year is the current one. Recording a grandparent who died in 2007 is
record-keeping, not grief — the factual fields stay, the condolences do not appear.

**The header action "Update Life Status" now works.** It called `openLifeStatusModal()`, which never
existed — the button was dead. It now routes to the canonical control: opens Essential Info, enters
edit mode, waits for each step to actually land (opening + entering edit in one tick collapses the
card), then scrolls the PAGE to the Life Status group and highlights it. Never `scrollIntoView` —
that would scroll the card's own overflow box and cut its header (locked hazard).

Hidden entirely on NETWORK records (canonical `.pa-hide-on-network`). Cause of Death stays optional
by the 2026-05-11 principle ("academic metadata lives in the uploaded document, not in a field").
Save writes `alive:false` + `lifeStatus` + `dod` + `deathPlace` + `deathCause` + `burial` +
`deathNotes`; from there the platform's own deceased treatment takes over automatically — red life
dot, "In Memory" badge, header meta switches to Date of Death + Age at Passing, family tree and
print follow. Verified: the new record renders as "Date of Death: May 9, 1948 · In Memory".

**After Save — recency decides, and nothing moves.** The record is NOT relocated to another
directory: "In Memory" is a *state*, not a place, and it stays in the family group it was created
in (moving a record mid-form, before it even exists, would be worse). Instead:

| Date of Death | After Save |
|---|---|
| within the last 12 months | the **In Memory** message (below) |
| older than 12 months, or unknown | nothing — the record just appears with its In Memory badge |

**The In Memory message** — `.unsaved-overlay.is-info.is-memory`. A death is not a system
notification, so the canonical pad is used at the platform's 600 content width with the canonical
red empathy heart instead of the warning triangle, and the body carries a two-voice hierarchy:

> IN MEMORY
> [portrait ●]  **Helen Smith**  ·  1949 – 2026
> ♡ We're deeply sorry for your loss.
> Helen's details are saved. Nothing more is needed today.
> When you're ready, we can build a care plan for **you** — support through the grief, and help
> with the practical and legal steps, at your pace.
> `Not now`  ·  `Create a Care Plan →`

**The care plan belongs to the USER, not to the deceased** (Violetka 2026-07-30: „care plan не е за
Джон, а за теб"). It is only *anchored* to the person record (spec §3.2, person-based); the support
— grief, practical, legal — is carried by the living. Never write "a care plan for [deceased]".

**Volume is the design.** An earlier version had three paragraphs, two red lines and seven bold
spans, five of which were a feature list (emotional support · the practical steps · the legal ones ·
obituary · memorial page). A condolence is not the place for a product list — what is inside
Post-Loss Support belongs to Post-Loss Support. Now: one red line, two calm lines, one bold word
("you"), and the card fits on screen at 487px without scrolling.

**Why "Create a Care Plan" and not "Open Post-Loss Support".** Per `docs/spec/3_post_loss_support.md`
§3.1 Path A, marking a person as deceased **is** the entry into Post-Loss Support: the user selects
or creates the person record, marks them deceased, adds the date of death, and initiates a
personalized Care Plan. Every plan is person-based, anchored to that record (§3.2), and combines
Emotional · Practical · Legal & Administrative steps with obituary and memorial page as linked
tools. So the offer names the real next thing and carries the anchor:
`post-loss.html?person=<id>`, so the personalization flow opens with Q2 (person) and Q3 (date of
death) already known.

**Copy rules.** Name the person in the title. Acknowledge the loss first — condolence and "no right
pace" — then say **what actually happened** and close the task; never a vague "they now have a place
in your plan", which says nothing and reads like a bug. Never congratulate. Remove the obligation
before offering anything. OFFER, never assign. Follow the section's own tone rules (§6.1.7): human,
calm, no exclamation marks, no urgency verbs, nothing procedural or transactional. "Not now" rather
than "Stay Here", because it says the door stays open.

**Design rules.** One bold element only (the title); the body is one calm 400 16/26 voice capped at
a 460 measure (~65 characters). The action takes the canonical **white** hover pill — never the
destructive red: this is an offer, not a warning. Heart = the canonical 20×18 empathy outline. The
canonical pad gradient is hardcoded 400×127 (the small pad's width) — on this 600 pad it stopped
mid-card and showed its corner radius as an edge, so `.is-memory` spans it full width at 190 tall.

**UX rules.** It fires **after Save**, never inline in the form. Esc and click-outside close it — an
offer must be easier to leave than to take. "Not now" is remembered per person
(`planafter:inMemoryOffer:dismissed`), so the same offer is never raised again on later saves;
Post-Loss Support stays one click away in the sidebar.

`family.html` / `network.html` were missing the canonical `#unsavedOverlay` markup entirely — so the
unsaved-changes guard silently did nothing there either; `addRecord.js` now injects it when absent.

Field-level conditionals are generic (`showIf: {key, value}`) — hidden fields don't render, don't
count toward the progress % and aren't validated.

### Step 3b — Full Setup = card-by-card wizard inside the same modal
(Violetka 2026-07-30: „и от тук нататък ти отваря карта по карта“ — XD confirmed.)

The modal stays open and walks the leaf's accordion cards **one card per step**, in the order
defined by the leaf's spec (Bank Accounts: Basic Info → Ownership → Services →
Additional Documents → …):

- **Header stays fixed** on every step: `Add Asset` + `Add detailed information to create new asset in just a few steps. You can save and return anytime.`
- **Record progress card** under the header — canonical `Your Progress / NN% / Complete` card
  (same component as the sidebar one, glow-bar rules). It reports the *record's* completeness
  (5% after Basic Info is reached), NOT the section's 52%. It grows as cards are completed.
- **Card heading** (e.g. `Basic Info`) + the card's **Expanded** guidance copy from the leaf spec.
- **The card's fields** — canonical `.ee-input-row`s, each with its ⓘ tooltip.
- **Footer:** `Skip for Later` (secondary pill, left) + `Continue` arrow-button (right).
  Last card's primary action is `Save`.

**Therefore: Quick Add ≡ step 1 of Full Setup (the Basic Info card) with `Save` instead of
`Continue` / `Skip for Later`.** One field-set definition serves both modes — no duplication.

`Skip for Later` advances without writing that card and leaves it flagged incomplete (it shows
up in the record's own progress and in the section's completion nudges).

### Save
1. write the record to the store (`paAssetsState` / `entriesStore`) with `type`, `category`, `subcategory`
2. tile appears inside the correct category → subcategory group in both views
3. progress % and the analytics/net-worth strips recalculate
4. close behaviour — **open decision, see §8.3**

Closing with unsaved input → canonical `showSystemPopup` unsaved-changes popup.

## 5. Reuse — one component, five call sites

`paAddRecordModal(config)` where config is:

```
{ recordKind: 'asset' | 'liability' | 'person' | 'pet' | 'contact' | 'document' | 'entry',
  titleAdd: 'Add Asset',
  known: { type, category, subcategory },      // whatever the entry point knows
  schema: <leaf field sets from the registry>,
  modes: ['quick','full'],
  onSave: fn }
```

People / pet / network switch to the same shell (their Step 3 keeps calling
`buildContactEditFormHtml` with presets) → the bespoke `.fm-addmodal` chrome disappears.

## 6. Data layer to build first

`_data/assetSchema.js` — one source of truth generated from `docs/spec/my_plan_taxonomy.md`
+ the 16 `docs/spec/asset-records/*.txt` specs:

```
{ 'assets': { 'Financial Accounts & Instruments': {
      inventoryBlurb: '…',
      subcategories: { 'Bank Accounts': {
          quickTitle: 'Quick Add',
          basicInfoExpanded: '…',
          fields: [ { key, label, type, required, tooltip, placeholder, options, quick: true } ],
          cards: [ 'Basic Info', 'Ownership', 'Services', 'Additional Documents' ] } } } } }
```

It then feeds: the resolver dropdowns · Quick Add fields · Full Setup cards · the record page's
Essential Info · the directory grouping in `assets.html` (today hardcoded HTML) · tile colours.

## 7. Canonical debts to clear in the same pass

The existing `.fm-addmodal` breaks four LOCKED patterns; the new shell fixes them and family
inherits the fix (sweep-the-whole-family rule):

| Now | Canonical |
|---|---|
| overlay `rgba(0,0,0,0.4)` + blur 12 | light-glass popup overlay (`.unsaved-popup` family) |
| close = 40×40 bordered circle | `.ef-form-close` — `cancel.svg` 20×20, opacity 0.5→1, invisible 60×60 hit-zone (XD confirms) |
| bespoke `.fm-addmodal-continue` | canonical arrow-button (auto-measured label, ±30px hover pill) |
| native `<select>` / `<input type="date">`, `.fm-addmodal-input` | `.ee-input-row` + 8×4 drop-arrow + `.doc-dropdown` panel |

## 8. Open decisions (need Violetka)

**8.1 Asset vs Liability.** Proposal: never ask. The CTA/pane determines the type; the page-level
`+` uses the active pane. No screen in XD asks the question.

**8.2 Full Setup Step 3 location — DECIDED 2026-07-30.** Stays inside the modal, card by card
(§4 Step 3b). No navigation to `record-asset.html`. Remaining sub-question: when the wizard
finishes (or is closed halfway), do we land on the new record page or back on the directory?

**8.3 After Quick-Add Save.** Proposal: stay in the directory, new tile animates in and is
highlighted; only Full Setup lands on the record page.

**8.4 Quick-Add field set — spec vs XD.** The Bank Accounts spec lists 5 quick fields
(Item Name, Bank, Account Type, Current Balance, Currency). XD adds Account Number, Add Specific
Image, Select Contact and Notes. XD wins visually; confirm the canonical quick field list before
the other 15 leaves are generated from it.

**8.5 Quick-Add title.** Spec says `Enter Bank Account Details`; XD says `Quick Add`. XD assumed
unless told otherwise.

## 9. Build order

| Phase | Deliverable | State |
|---|---|---|
| P0 | `_data/recordSchema.js` — full taxonomy (13 categories / ~60 leaves) + Bank Accounts leaf spec-exact, per-category generic sets for the rest, family/network groups + Layer-2 roles | ✅ built |
| P1 | `_data/addRecord.js` — Step 1 + Step 2 with the altitude rule, canonical chrome, opens inline | ✅ built |
| P2 | Step 3a Quick Add — Bank Accounts from the spec; Real Estate / Vehicles / Crypto / Digital / Business / liabilities / person / pet from the schema | ✅ built |
| P3 | Step 3b Full Setup — card runner, record progress card, Skip for Later, Save on the last card | ✅ built |
| P4 | Save → store → tile in the right subcategory + All Active group, survives reload; person → peopleStore + bidirectional edge + directory re-render; unsaved-changes popup | ✅ built |
| P5 | Migrate the rest (`.fm-addmodal` chrome deletion, entry chooser, vault, tasks) | ⏳ not started |

## 11. Verified in the browser (2026-07-30)

- Step 1 geometry within 1px of the XD inspector values (see §0).
- Continue/Save = canonical arrow button, auto-measured for any label length; hover = white pill,
  dash 10→30, ring fades — matches the XD hover frame.
- Asset Quick Add (Bank Accounts) → tile appears in List View under "Bank Accounts" **and** in the
  All Active "Financial Accounts & Instruments" group, value formatted `€8,450`, survives reload,
  no duplicates.
- Liability Full Setup (Mortgage) → 3 cards, progress 5% → 18%, Skip for Later works, Save on the
  last card creates the tile under "Mortgage".
- Required-field validation blocks Save and marks the field with the canonical error underline.
- family.html: Children → bidirectional `child`/`parent` edge with the Plan Owner, appears in the
  directory; Pets → pet-specific fields (Pet Name / Species / Care Details) + `pet-of` edge.
- network.html: contact lands in the picked group because `networkSubcategory` is now honoured
  explicitly by `getNetworkSubcategory` (heuristic only as a fallback).
- DOB = canonical Year / Month / Day dropdowns → composed to ISO on save.
- Mobile 390: fonts 1:1, margins flex 100 → 20, money strip and footer reflow.
- Test records created during verification were removed afterwards (localStorage only).
