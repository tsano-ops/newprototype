# PlanAfter — Family Segment: Developer Specification v1
**Scope:** Family Member & Pet Records · My Family Directory · Family Tree · Family Timeline & Life Story · Core flows (Add Family, Delete Record, Living Status Update)
**Date:** 2026-07-30 · **Author:** Violetka Alexieva · **Status:** Ready for development
**Reference implementation:** HTML prototype (`record.html`, `family.html`, `family-tree.html`, `family-timeline.html`, `life-story.html`, `_shared.js`, `_data/*.js`). The prototype is the visual and behavioral reference; this document is the contract.

Legend: **[MVP]** build now · **[P2]** later phase · **[OPEN]** decision pending — ask before building.

---

## 1. Core Principles (LOCKED)

1. **Record = Single Source of Truth.** A Record is the single authoritative data object for one real-world entity (person, pet, contact). Data is stored once, edited only inside the Record's Input Cards, and referenced everywhere else via read-only projections (Summary Cards). No summary card owns data.
2. **Link, don't copy.** When an existing Record is referenced from another Record, the connection is a link. Displayed data always syncs from the source Record. Changing a phone number in the source updates every place it appears.
3. **Quick Add/Create = the same Essential Info fields, minimal set.** Creating a record from within another context opens a mini-form containing a subset of the canonical Essential Info fields. On save the new Record is created in the correct directory and auto-linked to the current context.
4. **Inline edit of a linked record requires confirmation.** Editing linked data from a host record shows: "You are about to change the source record '<Name>'. This change will apply everywhere this record is linked. Confirm?" All changes go to the audit trail.
5. **Replace-link flow.** A linked record can be swapped for another existing record or a newly created one; the system confirms before replacing.
6. **Adding a person is not an event — it is a structural update.** The relationship engine recalculates placement after every mutation.

---

## 2. Data Model

### 2.1 Person object (canonical fields)
```
id: string
firstName, familyName, name (display), middleName?
role (display string), roleLayer1 (relationship type), roleLayer2 (specific role), roleLayer1Other?
photo (+ cropX, cropY, scale), album?: string[]
dob: 'YYYY-MM-DD' (partial allowed), dod?, alive: boolean
lifeStatus: 'Living' | 'Deceased' | 'Unknown'
gender, placeOfBirth, citizenships: string[], countryOfResidence?
relationships: Edge[]
categories: string[]        // routing key: ['family'] | ['family','pet'] | ['network']
sharedTo: string[]          // plan-role slugs: executor | beneficiary | contributor
emails: [{value, primary, label}]
phones: [{code, value, primary, label}]
address: {street, city, postal, country, label}
socials: [{platform, handle, url}]
notes: string
customTimelineDates?: [{label, date, notes}]
// deceased extras:
placeOfDeath?, causeOfDeath?, causeOfDeathOther?, burialLocation?, deathNotes?
// pet extras:
species, breed, microchipId, primaryVet, vetPhone, guardianContact
// network extras:
accessLevel, organisation, professionalTitle, networkTimeline{...}
// memory extras (life story):
dobNotes?, dobPhoto?, dobMediaType?, dobMediaName?
```

### 2.2 Relationship Edge
```
Edge = { toId, type, specificRole?, dates? }
```
- `edge.type` = the OTHER person's role relative to the record owner (Layer 1, stored).
- **Layer 2 (Specific Role) is derived at render time, never stored** — from edge type + other person's gender (e.g. `parent` + Female → "Biological Mother" unless specificRole overrides).
- Every edge is **bidirectionally mirrored** by the relationship engine (inverse computed: parent↔child, pet-of↔guardian, spouse↔spouse…).
- `dates` keys: relationshipStart, marriageDate, civilPartnershipDate, cohabitationStart, engagementDate, separationDate, divorceDate, dissolutionDate, relationshipEnd, adoptionDate, guardianshipStart, guardianshipEnd, joinedOurFamily, plus `custom_<ts>` (+`Label`/`Notes`). Any key can have a `<key>Notes` twin. Dates live on the edge and are mirrored to both sides.

**Edge type vocabulary:** spouse, former-spouse, civil-partner, fiance, child, step-child, adopted-child, foster-child, parent, step-parent, adoptive-parent, foster-parent, sibling, half-sibling, step-sibling, foster-sibling, grandparent, grandchild, great-grandparent, great-grandchild, aunt-uncle, niece-nephew, great-aunt-uncle, great-niece-nephew, cousin, step-cousin, step-aunt-uncle, step-niece-nephew, godparent, godchild, in-law-parent, in-law-sibling, in-law-child, pet-of, guardian, family-pet, extended.

### 2.3 Derived relations (never stored)
- **Siblings** derived via shared biological parents.
- **In-laws** (`in-law-*`) derived on the fly; if a stored in-law edge is found it is skipped.
- Relationship read API returns `{person, edgeType, derivedLayer2, isInLaw, dates, isDerived}`.

### 2.4 Relationship Engine (runs after every mutation) [MVP]
Idempotent passes, then persist:
1. Cleanup orphan edges/suggestions pointing to deleted people.
2. Dedupe edges by `toId`; normalize legacy types; fix wrong-direction edges via inverse computation.
3. **Tier A:** mirror every family/pet edge bidirectionally (fill blanks only; skip derived `in-law-*`; skip network).
4. **Tier B suggestions:** re-derive suggested relationships (spouse↔children → "Confirm biological / step / adopted"; children↔children → siblings; children↔owner's parents → grandparent/grandchild), `confirmed:false`, respecting `rejectedSuggestions`.

### 2.5 Single grouping module [MVP — refactor]
Directory grouping, analytics grouping, and tree buckets must use ONE shared classifier (`familyGroup`). The prototype currently duplicates the group regexes in two places with divergent labels ("Extended Family" vs "Extended") and divergent category filters — consolidate.

---

## 3. Record Page (Family Member / Pet)

One record page, driven by `categories` → body flags: record-view, pet, network, deceased. Gate classes control per-type visibility of every card/field.

### 3.1 Header Summary Card
- Back button; avatar (photo or initials fallback: `SJ` style) + life-status dot (Living #61C553 / Deceased #FF2C55 / Unknown #9C9C9C).
- Full name; breadcrumb: `My Family • <Specific Role> • Since <date>` (partner roles show timeline); Pet: `My Family • <species> • <breed>`.
- Meta rows: `In Memory` (red, first, deceased only) · `Date of Birth:` + `Age:` (deceased: + `Date of Death:` + `Age at Passing:`) · `Role in Your Plan:` (from sharedTo; hidden for pets and deceased) · `Shared To:` + avatar stack **[MVP: make data-driven — currently hardcoded in prototype]**.
- Right action bar (top→bottom): Update Life Status · Add Family (hidden on pet) · Download (PDF/print) · Share · Delete. All icons follow the Record Action-Bar Icon Pattern (SVG two-layer crossfade). **[MVP: wire Add Family and Share — currently dead icons; Update Life Status → see §7]**

### 3.2 Tabs
Person: **Overview · Documents (+count) · Album · Life Story · [Care Plan — only when a Personalized Post-Loss Care Plan exists for this person, see §7.7] · [Memorial Page — deceased only, see §7.5]**.
Pet: **Overview · Documents · Album**.
Network contact: Overview · Documents (· Memorial if deceased).

### 3.3 Overview cards (order, person record)
1. **Essential Info** — single Edit toggle flips whole card read↔edit. Read rows: Full Name · Role in Your Life · Partnership/relationship timeline list · Gender · Date of Birth · Place of Birth · Citizenship(s) · Country of Residence · Life Status · (deceased block §7.3). Edit adds avatar picker (Album/Styles/Reposition/Add New), required: First Name, Family Name, DOB, Relationship Type, Specific Role, Citizenship(s), Country of Residence. Bottom band: `Identity & Vital Documents` + Add Document (entry types: Passport, National ID Card, Driver's License, Birth Certificate, Residence Permit, EU Blue Card, Visa, Work Permit, Social Security / National Insurance, Name Change Document, Citizenship Certificate, Refugee Status Document, Death Certificate, Marriage Certificate, Other).
2. **Contact Info** — 4 sub-sections (E-mails, Phone Numbers, Addresses, Social Media Profiles), each with own ⋯ menu (Edit / Add) and per-section save. Empty state text per section.
3. **Family & Relationships** — hidden for pet/network. Status block (`Marital / Partnership Status`, `Number of Children` + `Minors` counters with info popovers), collapsible groups with member Linked Summary Cards (avatar, dot, name, "Your Husband • Since <date>", DoB/age, plan-role badge, ⋯ menu), per-group `+ Add <X>` buttons in edit mode.
4. **Medical Info** — visible on pets. Groups: Blood Type, Allergies, Medical Conditions, Medications & Supplements, Medical Devices & Implants; confirmed-negative flags (NKA etc.).
5. **Education** · 6. **Employment & Affiliations** · 7. **Beliefs, Hobbies & Interests** · 8. **Life Reflections & Memories** · 9. **Dreams & Aspirations** — person only, entry-based (ANEF form pattern).
10. **Roles & Access in Your Plan** — Roles pills + Manage Roles; Visibility Overview table; Temporary Access; Why They Have Access; Granular Permissions toggles; Post-Mortem Access Rules toggles. Data-driven from sharedTo + assignments.
11. **Routines & Care Instructions** — pet only.
12. **Tasks & Reminders** — all types. **[MVP: make data-driven]**
13. **Shared With** — all types. **[MVP: unify with header Shared To + Roles & Access into ONE data source — three disconnected surfaces in prototype]**

Card subtitles and narrative copy have three full sets (family / pet / network) — take verbatim from prototype.

### 3.4 Documents tab
Header + `Add Document` → in-place entry form (About This Document Entry: *Document Type → *Group/Category → *Document Name (auto-suggested) → Documentation & Storage (location, details, link, upload ≤25MB) → People & Contacts → Notes & Instructions → Save). Filter bar: Select All, Archive, Remove, search, By Type. List grouped by entry group titles; row ⋯: Edit / Archive / Delete (or View Source for entries owned by another record). Status ring: both / digital / location / none.
Pet document types: Pet Passport, Microchip Registration Certificate, Vaccination Record, Pedigree Certificate, Adoption Papers, Pet Insurance Policy, Health Certificate, Sterilization Certificate, Breed Registration, Veterinary Records, Import / Export Document, Identification Tag Info, Other.

### 3.5 Album tab
`PROFILE PHOTOS` grid from `person.album[]` (avatar changes append here) + other photos. **[P2: full album; MVP: profile photos + Life Story media feed (see §10.6)]**

---

## 4. Add Family — Canonical Flow (DECIDED 2026-07-30)

**Canon: ONE form, every entry point, always with the link-or-create step.** The prototype's three divergent implementations must be consolidated; the tree-modal variant is closest to canon.

### 4.1 Entry points (all open the SAME flow)
| Entry point | Relationship |
|---|---|
| Record header action bar → Add Family **[MVP: wire]** | selectable (Mode A) |
| Family & Relationships card → per-group `+ Add <X>` (edit mode) | locked by button |
| Family Tree → `+` on any card → cross picker (Child / Partner / Sibling / Parent) | locked by picker |
| Family Tree → "Add Father/Mother/…" placeholder card | locked + Specific Role pre-selected |
| My Family directory → `Add Family Member` button | selectable (Mode A) |
| Directory/linked card ⋯ menu → Add Family **[MVP: wire]** | selectable (Mode A) |
| Onboarding drafts | system-generated |

**Remove:** the directory "Quick Add / Full Setup" two-mode modal (Quick Add is a non-persisting stub — delete it).

### 4.2 Flow
1. **Contextual title** (read-only): `Adding a <Relationship Type> to <You | Name>` (tree: `Adding a <Type> for <FirstName>` + anchor mini-card).
2. **Step: Link an Existing Profile or Create New.** Searchable picker over My Network (or My Pets for pet flow); family records and already-related people excluded. Bottom action: `Create New Profile` (red).
   - Pick existing → **Configure Relationship** panel (relationship type locked, choose Specific Role + dates) → save links the existing record.
   - Create New → canonical mini-form (§4.3).
3. On Save → §4.5.

### 4.3 Create-New form fields (order, LOCKED)
Avatar (`Add Profile Image`) · `* First Name` (pet: `* Pet Name`) · `* Family Name` (hidden for pet; Maiden/Married toggle for female-implied roles, with genealogy tooltips) · `* Date of Birth` (Y/M/D; optional for pets) · `Life Status` (Living default / Deceased / Unknown) — **Deceased expands the Unified Death Block inline (§7.3, minimal variant: \*Date of Death + Place of Death)** · Relationship Type (hidden — locked from context) · `* Specific Role` (pet: `* Species`; "Other (custom)" → `* Specify Relationship`) · relationship/timeline dates per role (e.g. Marriage Date, Adoption Date, Joined Our Family) · pet extras: Breed, Microchip ID, Primary Vet, Vet Phone, Guardian / Caretaker · `Primary E-mail` + Add E-mail (propagates to Contact Info card as primary-editable) · Save (circular arrow, bottom-right).
**DECIDED: Middle Name, Citizenships, Country of Residence are NOT in the quick form** — completed later in Essential Info. Excluded entirely: document entries, vault uploads, legal templates, permissions, tasks.
**Smart defaults:** Add Parent when a Father exists → pre-pick Biological Mother (and vice versa); Add Spouse when a current partner exists → pre-pick Former Partner / Spouse.

### 4.4 Parents block — Add Child (DECIDED: required at EVERY entry point)
- Parent 1 = context anchor (implicit, locked).
- `* Other Parent (Father|Mother)` — required, save blocked if missing. Options: **Partners** (current/former, opposite gender) → **From Contact List** (My Family + My Network) → **No Father/Mother (single parent family)** → **+ Create new record** (inline sub-form: `Adding <Father|Mother> for <child's first name>`, avatar, *First Name, Family Name, *DOB, Life Status). Creating a new parent also links them to the anchor as spouse (or former-spouse if anchor already has a partner).
- `__none__` → `singleParentFamily: true`, no edge.

### 4.5 On Save (propagation, LOCKED)
Create Record in correct directory → write bidirectional edge (canonical type + inverse) → relationship engine run → refresh: Family Tree (new-arrival animation ~1.9s), My Family directory, F&R cards on both records, analytics/header stats, avatars sync. Email → Contact Info card. Toast: `<Full Name> created and added as <Role>`.

### 4.6 Validation
Required per §4.3; errors = red underlines + `showSystemPopup` "Missing Information" with bullet list. Edge cases: Adopted Child (adoptive parents drive legal logic), Unknown parent (explicit selection only, lineage marked missing), multiple citizenships (one Primary, drives jurisdiction), deceased child/pet (record created in Memorial state, "In Memory" on cards), Extended Family (subgroups: Aunts, Uncles, Cousins, Nieces & Nephews, In-Laws, Other; sorted alphabetically).

---

## 5. Delete Record — Canonical Flow (DECIDED 2026-07-30)

Applies to Family Member, Pet, Network Contact. **Never** to Plan Owner (no delete affordance on My Profile + hard guard in code).

- Entry: record action bar trash icon (hover label "Delete") + linked-card ⋯ menu "Delete record". Both call ONE shared flow (prototype has two divergent paths — consolidate).
- Confirmation: **`showSystemPopup`** (canonical destructive pattern — black pill, no red button, no type-DELETE). Copy (canonical): title `Delete Record`, body `Permanently delete the record for <Name>? This removes them from your plan everywhere — every record's relationships, the family tree, statistics, and any shared access. This action cannot be undone!`, actions `Cancel` / `Delete`.
- On confirm (transactional): remove person from store → cleanup orphan edges + suggestions on all others → strip id from all entries' relatedTo/linked contacts → remove vault/media links → persist → re-render all surfaces (directory, tree, F&R, analytics) → remove all DOM projections incl. detached dropdown panels.
- Redirect: if on the deleted record's page → back to parent directory (family.html / network.html; **[MVP] pets → family.html#pets**). From a card menu → stay, re-render.
- Success toast **[MVP — wire the toast listener]**: `<Name> deleted permanently`. If record was shared: notify collaborators "A record shared with you has been deleted by the PlanOwner." **[P2]**
- **[P2] Role dependency guard:** if the person holds roles (Executor etc.) or appears in legal documents — block with "This person currently has assigned roles. Remove their roles before deleting this record." + Manage Roles button. Error states E1–E7 from the Drive spec ship with this phase.
- Audit log entry (GDPR, PII masked, 10y retention) **[P2 — backend]**.

---

## 6. My Family Directory

- Tabs row: `Family Tree` | `Family Members` | `Timeline` + Find a person + filter funnel + ⋯ (Add Family / Download / Print).
- Analytics pad, 4 modes: `My Family` / `Records` / `Immediate Family` / `Extended Family` — metric, trend, segmented bar, legend, 3 "what's missing" prompts with gap links (`Next: add your <X> — one click away`). Gap links open Add Family with relationship pre-locked. **[MVP] Immediate/Extended tabs must also filter the list (currently analytics-only).**
- Group order: Spouse / Partner → Former Spouse / Partners → Children → Parents → Siblings → Grandparents → Grandchildren → Pets → Extended Family. Empty groups hidden. Plan Owner has no card. **[MVP] In-group sorting: alphabetical (currently unordered).**
- Card (List 600×120 / Gallery tile): avatar + life dot, name, role (from Plan Owner POV), DOB + Age (deceased: Date of Death + red `In Memory` badge), right badge (plan role). Click → open record. ⋯ menu **[MVP: wire]** — `Open Profile` / `Update Relationship` (→ record Essential Info edit, Role in Your Life focused) / `Update Life Status` (→ §7 Trigger B') / `Add Family` / `Delete record`.
- Filters: search by name, View (Gallery/List **[cut Table or build it]**), By status (All / Living / In memory), By data (Missing photo). **[MVP] fix: emit `data-life-status` on cards; filters must work in Gallery view too.**
- Deceased: red dot + In Memory badge, stays in its group (no separate section, no grayscale).
- Add Family Member button → §4.

---

## 7. Living Status Update & Memorial (DECIDED 2026-07-30)

### 7.1 Triggers — all use the SAME Unified Death Information Block
- **A — Record header action bar → Update Life Status** → modal: Mark as Living / Deceased / Unknown; Deceased → Unified Block in modal. **[MVP — currently a dead icon]**
- **B — Essential Info → Life Status radios** (Living/Deceased/Unknown) → Deceased expands the Unified Block **inline in the card** (no modal). ✅ built.
- **C — Add Family create form** → Deceased expands the minimal Unified Block inline (§4.3). Record saves directly in Memorial state.
- Linked-card ⋯ "Update Life Status" deep-links into B.

### 7.2 Reverting Deceased → Living
Requires confirmation: "Changing life status from Deceased to Living will remove memorial features (Date of Death, Cause of Death, Burial Location, Death Notes) and post-loss support. Are you sure?" **[MVP — currently silently destroys data]**

### 7.3 Unified Death Information Block — fields
**[MVP]** Empathy header: "We're deeply sorry for your loss. Nothing here is urgent — you can enter only what feels right." + CTA `Open Post-Loss Support →` (**fix target — must point to the person-scoped post-loss space, §7.5**) · `* Date of Death` (not future, not before birth) · `Place of Death` · `Cause of Death` (Natural Causes / Illness / Accident / Heart Failure / Unknown / Other → `Specify Cause`) · `Burial / Cemetery Location` · `Additional Notes`.
**[P2]** Death Certificate upload + OCR autofill (success/partial/failure microcopy; encrypted-storage note) · Hereditary block when Cause = Illness (Primary Illness, Hereditary Risk Y/N/Unsure, Related Hereditary Conditions multi-select, Notes for Family Health Awareness) · "What happens next" info box.
Missing DoD → allow save-later (except required in trigger C). Minimal required fields by design — the user is grieving.

### 7.4 Memorial state — visual canon (DECIDED)
**The ONLY visual markers are: red life dot (#FF2C55; header #FF0000 unified → use #FF2C55 everywhere) + red `In Memory` label. Photos remain FULL COLOR everywhere — no grayscale, no dashed borders, no opacity dimming.** (Overrides older spec text.) Family tree card shows `<DOB> • <DOD>` (no age); directory/F&R cards show In Memory badge; header meta gains Date of Death + Age at Passing; "Role in Your Plan" row hidden.

### 7.5 Memorial Page tab **[OPEN — layout not final]**
Direction (per Violetka, 2026-07-30): the deceased person's record gains a tab that is the **person-scoped entry into Post-Loss Support**:
- No care plan yet → CTA "Create personalized care plan" (+ memorial starter).
- Care plan exists → progress/steps + access to Memorial Page (Remembered After), Obituary, and related tools.
The prototype's current hub (status strip + 4 cards: Obituary / Guest Book & Memories / Photos & Media / Service Information + public URL block) is the working placeholder. Final layout to be confirmed — do not over-invest before then. Requires: memorial/care-plan store keyed by person **[MVP: store + states; P2: full builder integration]**.

### 7.6 Post-death system logic **[P2 — spec'd, build later]**
On save: executor/trustee/deputy held by deceased → prompt "Choose Replacement" (ignored → task); guardian of minor → prompt new guardian; beneficiary of assets → prompt "Review Assets" + task "Update beneficiary settings"; hereditary risk = Yes → suggest updating family health cards; auto-create "Post-Loss Support for <Name>" workspace (admin checklist, emotional tools, memorial starter, AI assistance). Executor gets access to memorial/PLS only after Plan Owner's own death.
**[MVP]** Success feedback after marking deceased: banner "The information has been updated. When you feel ready, the Post-Loss Support Section is here to help you and your family."

### 7.7 Care Plan tab (person-scoped execution surface) [MVP]
Appears inside the personal record once a Personalized Post-Loss Care Plan has been created for that person (body flag `pa-has-careplan`, driven by a per-person care-plan store). One unified view — no separate internal support tabs.

**Layout:** intro text + utility row (select / remove / archive actions + search field), then three grouped headings in the record heading pattern: **Emotional Support · Practical Support · Legal & Administrative Support**. Steps are auto-placed under the right heading by their support type — system-controlled, never manually organized by the user.

**Single Step Card (collapsed):** status indicator (color-coded) · step title · phase line (`0–72 hours`, `First 2 weeks`, `First 3 months`…) · pinned + done icons (click-toggled) · ⋯ action menu (Universal Dropdown Pad, appended to body). States: **Pending** (added, not yet viewed) → **Active** (auto-promoted on first expand) → **Done** (manual only). Proposed colors from platform palette: Pending #FF9500 · Active #667EEA · Done #61C553.

**Action menu:** Mark as done · Pin · Remove from plan (= archive treatment: moves to bottom of its group, reduced opacity; underlying step survives in the Post-Loss system; uses the canonical Archive confirmation popup) · Assign (to Contributor or Executor) · Add reminder.

**Expanded step (inline dropdown, no navigation):** three sequential layers — (1) **Step Description** (always shown; what/why/context); (2) **Optional Sub-Steps** (individually collapsible rows with own titles + detail; only when the step genuinely needs breakdown); (3) **Add New Entry flow** — the platform-standard Documentation & Storage block: Location of the Original Document (Home safe / Lawyer's office / Bank deposit / Cloud → Add link / Other → Please specify) · Location Details · the canonical File Upload Dropzone (dual-zone Upload File | Drag & Drop, dashed border, hover = white circle behind icon + subtle text shift ≈120–150ms ease-out, formats PDF/JPG/PNG/GIF/DOCX/RTF/TXT/XLSX/MP3/WAV/MOV/MP4, max 25 MB, AES-256 notice, Empty→Uploading→Uploaded→Error states) · uploaded File Row Cards (type icon, name, timestamp "Uploaded Right Now" → "Uploaded 2 days ago"/"Updated on <date>", trash → canonical Delete File confirmation popup).

**Reuse, don't rebuild:** the dropzone, file row cards, delete-file popup, archive treatment, and dropdown pad all already exist as locked platform components.

---

## 8. Family Tree

### 8.1 Layout (canopy metaphor, LOCKED)
Row-based generations, DOM order deepest descendants → children → **anchor row** → parents → grandparents → great-grandparents (depth 5 = "5+"). Anchor row: left flank = ex-spouses then current spouses, center = anchor, right = siblings. Descendant partners inject inline next to their partner. Missing ancestors render as **"Add Father/Mother/Grandfather…" placeholder cards** that recursively spawn upward per generation setting. Step/adoptive/foster parents append to the first ancestor row only. Pet anchor → no genealogy rows.

### 8.2 Cards
240px glass card: avatar + life dot, name (marquee on overflow), role label from anchor's perspective (full modifiers: "Biological Mother", "Half-sister", "2× Great-Grandfather"; auto-shrink), dates (`Mar 15, 1950 (Age 75)` / deceased `Oct 17, 1927 • June 8, 2007`), `+` add button. States: anchor, deceased, ex (with branch tooltip "Click to view the family branch of <Name>"), placeholder, hot (line hover), new-arrival, active-add.

### 8.3 Connector lines (McGoldrick-informed, LOCKED)
White 2px SVG, positions from live layout. Marriage: current = solid (cy−8); former = dashed 6-6 (cy+8) with pass-under ticks. Couple→children unified fork (trunk from marriage midpoint, sibling bar, per-child stubs, r8 rounded corners); solo-parent fork from card top. Per-child style: biological solid · adopted dashed 6-6 · foster dotted 0-8 · step **no line** (step shown via role label only). Hover: fork highlight + tooltip ("Current marriage", "Biological child", "Adopted, step or foster"…). Legend panel matches.

### 8.4 Interactions
Pan (drag empty canvas; touch drag; no pinch **[P2]**), zoom −/readout/+ (**[MVP] consolidate the two competing zoom implementations into one**), re-center, fullscreen, generations chip (1–5+), Find a person. Card click → re-anchor tree to that person (fade transition, 5-deep back history, breadcrumb `← Back to Sarah · Viewing <Name>'s family`, URL hash). `+` → add mode (canvas dims, cross picker: Add Child ↑ / Add Partner ← / Add Sibling → / Add Parent ↓ / Skip for Later) → §4 form. Placeholder click → §4 form with Specific Role pre-selected. Esc closes add mode.
**[MVP] Extend cross picker or card menu with Add Pet / Add Extended / Add Former Partner** (types exist, unreachable today).

### 8.5 Coverage gaps to close **[MVP]**
Extended family (aunts/uncles/cousins…) currently ignored by layout — decide: render in an extended band or explicitly out of tree scope (directory only). Direct grandparent/grandchild edges (no intermediate parent) not traversed — traverse or auto-suggest intermediate. In-law ghost cards computed but never rendered — either render behind spouses or delete the dead code. Pets as non-anchor members not shown.

### 8.6 Filters & analytics
**[MVP]** Build the filter row (markup missing; CSS/logic half-exist): toggle In memory / Pets / Former partners / Extended — driven by data attributes, not hardcoded ids. Analytics header: family-mode counts are real; Protection and What's-Next modes are hardcoded — **[P2]** or cut. Remove dead legacy stats markup.

### 8.7 Empty state & onboarding
Plan Owner with zero relationships → auto-open cross picker, title "Start Building Your Family Tree", anchor role "Me", "Skip for Later" (persist dismissal **[MVP — currently session-only]**). One-time hint: "Extend your tree — Click the + on any card to add a parent, child, sibling or partner." (Skip tour / Got it, 30s auto-dismiss).

---

## 9. Family Timeline

- Third tab of the Family set. Analytics modes: `Generations` (life-bars chart per member dob→dod/today, decade axis, now-line, `In memory · N yrs`, paginate at 12, bar click → record) · `Events` (metric + cats: Births / Marriages / Deaths / Milestones) · `Future` (Within 12 months / 3 / 5 / 10 years).
- Filters: All / Births / Marriages / Deaths / Milestones.
- Stream grouped by year; year meta `Sarah age N` / `upcoming` / `before your time`.

### 9.1 Event derivation (ALL derived — nothing hardcoded)
From person fields: dob → `<Name> was born` (mirrored to parents); dod → `<Name> passed away`. From edge dates: married / divorced / separated / engaged / started their relationship / civil partnership / `<Pet> joined the family` / custom edge milestones. From entries: education & employment timelines (Graduated from X, Started at X…); essential whitelist (Citizenship Certificate → "Became a citizen of…", Name Change); medical only with explicit `inLifeStory` opt-in. Plus user moments (custom events store) and projected future events (round-decade birthdays ≤5y, wedding anniversaries 5/10/20/25/30/40/50 ≤10y). Dedup by id-pair+key and fact-vs-entry same-day pass.

### 9.2 Event card
Type-color dot · title + memory chip · subtitle · formatted date (partial-date aware) · `Sarah was N` · ≤3 person avatars · ⋯ (Hide from story [Life-Story surface only] / Delete moment / Delete memory) · memory prose (clamp >220ch) + media · empty nudge "No one has added a memory yet — ask someone who was there." · meta `N photos · N memories from others · N waiting` · actions `Add memory` / `Edit memory` / `Ask someone` · contributor strip (Awaiting reply / Submitted / Accepted / Declined). Inline expand → view/edit; system events lock title+date, custom events fully editable.

### 9.3 Add moment
Inline canonical entry form: `* Event Name` · `* Date` · `* Who's Involved` (contact picker + Important! link-a-record callout) · optional Add Memory · optional Add Photo/Video/Document · "Need help remembering?" → Select a person + Send invitation.

---

## 10. Life Story (person-scoped) & contribution loop

1. **One extractor, three surfaces:** Family Timeline (all-family), Life Story tab on every person record + profile (filtered to person, with Hide-from-story soft-hide per person), life-story.html standalone (Timeline / The Path / Categories views).
2. Person-scoped extras: health line (`N moments · N memories waiting for you`), People-in-your-story strip + Invite, needs-you review prompt (`<Who> added a memory — read it and decide`).
3. **Write-back is bidirectional:** memory edits write to the source (person field notes / edge dates mirrored to both spouses / entry milestoneMemories / custom event) — an edit in a record's Life Story appears on Family Timeline instantly.
4. **Contributions:** invite → contributor adds memory (contribute.html surface) → owner reviews (Accept/Decline) → accepted media joins the story.
5. **[MVP] Store consolidation:** merge the orphan `paLifeStoryExtra` store (life-story.html add-popup writes there; never reaches the shared timeline) into the canonical custom-events store; wire the inert upload zone; Reflections quiz already posts into custom events — keep.
6. **Album feed:** `collect media for person` (owner + accepted contributor files, sorted by moment date) — consume on the record Album tab too (currently profile-only).
7. Stores (client prototype): custom events, contributions (keyed `person:<id>:<key>` / `edge:<a>::<b>:<key>` / `entry:<id>:<label>` / `custom:<id>`), hidden events per person. Production: server-side equivalents with the same keys.

---

## 11. Cleanup list (prototype debts the build must not inherit)

1. One Add flow (kill F&R-inline/tree/directory divergence; delete Quick Add stub, legacy modal, unreachable LEGACY block + dead save partner).
2. Wire or remove dead entry points: header Add Family/Share icons, directory ⋯ menu items, `openAddFamilyForm`, `frAddFamily`, `frUpdateRelationship`, `frUpdateLifeStatus`, `openLifeStatusModal`, orphaned invite-email injector.
3. One delete path (§5), one deceased visual language (§7.4 — remove grey/grayscale dead CSS and stray grayscale inline styles), one zoom implementation, one grouping module (§2.5).
4. Data-driven: Shared To/Shared With surfaces, Tasks & Reminders card, tree legend counts, memorial status strip.
5. Fix: `data-life-status` emission (directory filters + search "In Memory" casing bug), deceased→living confirm (§7.2), toast listener, pets redirect after delete, broken `post-loss-support.html` link, stale record-family/pet/network.html forks (delete files).

---

## 12. Open questions
1. **Memorial tab final layout** (§7.5) — hub vs full-page; Remembered After integration.
2. Extended family in the tree (§8.5) — render band or directory-only?
3. Table view in directory filters — build or cut?
4. ~~Care Plan tab on person records~~ — RESOLVED 2026-07-30: full spec in §7.7 (source: Post-Loss spec 6.6.1–6.6.3.5).
