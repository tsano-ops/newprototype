# Card IV — Medical Information (spec + functionality TODOs)

Source: Violetka pasted the full Card IV spec 2026-06-08. This card is the single
structured source of truth for a person's emergency medical profile (Me, My Family &
My Network → record → Overview → Card IV). Read-only snapshot; data is edited in the
underlying entries/cards (Essential Info for name/DOB, Will & Legal for legal docs) and
reflected automatically here.

## States
- **Collapsed:** title "Medical Info" / sub "Health Information & Records" / caret. Click anywhere → expand.
- **Expanded (read mode):** narrative text + Medical Profile Status (completion %) + "+ Add New Entry" CTA
  (same style as Essential Info/Documents; PlanOwner only; on click → button hides, inline category-agnostic
  Entry Form expands below, starts with Category selection; on Save → form collapses, button returns, entry
  lands in the right section) + the Emergency Medical Card (read-only snapshot) + the six sections.

## Emergency Medical Card — read-only snapshot (fixed order)
Full Name · DOB · Blood Type (value or interactive placeholder if missing) · Allergies (high-vis pills, or
"No Allergies") · Medical Conditions (compact names, or "None listed") · Medications (compact list from
condition medication rows, or "None listed") · Medical Devices/Implants (compact, or "None listed") ·
Emergency Contacts (linked contact pills — expandable + removable, inline add/search) · Primary Doctor (same).
- **Card actions:** Share · Download (opens wallet-card prototype) · Print.
- **Inline quick-add:** each snapshot block has a "+" that opens an inline form for THAT section (Blood/
  Allergies/Conditions/Devices) — appears within the block, no navigation.

## Six sections (read mode) — each = entry-row cards with collapsed summaries + sorting + archive
Blood Type · Allergies · Medical Conditions · Medical Devices/Implants · Legal Medical Documents · Other
Medical Info. (Each has document-attached vs not-attached summary variants, and a defined sort order —
see full spec text in chat / DESIGN doc.)

## FUNCTIONALITY TODOs (what Violetka asked "веднага" — these are JS, not CSS)
1. **EMC "Select Contact" fields** (`.emc-contact-select`) must behave EXACTLY like the canonical
   searchable picker. PRECISE MECHANISM (found 2026-06-08): the canonical `openContactPicker(wrapEl)` is in
   `_shared.js` ~line 20184 — it works on `.ee-contact-picker` elements (detaches `.ee-contact-suggestions`
   to body, position:fixed 10px below input, focuses `.ee-contact-picker-input`, sets "Type to search…",
   real-time `filterPickerOptions`, keeps the red `.anef-add-new-contact` CTA for create-new). The EMC's
   `.emc-contact-select` is a DIFFERENT (non-functional) class → that's why it doesn't work. FIX: rebuild
   the EMC "Select Contact" as a real `.ee-contact-picker` (with the contact-option list of people + the
   search input + suggestions + "Add New Contact" CTA), so clicking it opens the canonical picker to LINK an
   existing record/contact OR create a new profile. The EMC contact section is generated in the EMC builder
   (`.emc-contact-card` / `.emc-contact-select` markup) — change that generator. Do it for BOTH desktop +
   mobile. (SPACING already fixed 2026-06-08: `.emc-contact-select` aligns @20 on mobile = the contact card;
   desktop already aligned @100.)
2. **EMC people summary cards** (`.emc-contact-card` — John Johnson / Gregory House) must work like summary
   cards everywhere: **click → expand DOWNWARD → reveal the contact's details**. Reuse the platform summary-
   card expand behaviour, don't reinvent.
3. **EMC ⋯ options menu** (Share / Download / Print) — the card's top-right ⋯ opens the canonical dropdown pad
   (`.doc-dropdown`, body-appended) with Share/Download/Print rows.
4. **Share / Print / Download → open the WALLET mobile card** (the wallet-card prototype) on the phone.
5. Inline per-section "+" add forms; status labels ("No Allergies" / "None listed" / "Unknown allergies");
   the six-section sorting + archive priority per the spec.

## WALLET CARD (what Download/Share/Print generate — Violetka ref 2026-06-08)
Does NOT exist yet — must be BUILT (no wallet/medical HTML file; the EMC is only inline in record
pages). A standalone shareable/downloadable "wallet" presentation:
- "Wallet" page header + "+".
- Red **Emergency Medical Card**: PlanAfter logo (left) + "Emergency Medical Card" (right, white) header
  bar; avatar + Full Name + "DOB (Age N)"; **Blood Type** (AB+ pill + drop); **Allergies** (severity pills
  — Milk/Mild shorter, Peanuts/Severe longer, same severity-width encoding as the in-card EMC);
  **Medical Conditions and Medications** (Asthma/Epilepsy outline pills + bulleted meds "Albuterol (Once
  Daily)", "Levetiracetam (As Needed (PRN), 1 Tablet)"); **Medical Devices & Implants** (Pacemaker/ICD
  (Heart) pill); **Emergency Contacts** (red left accent bar, contact card: photo/initials + Name + role +
  phone + round red **call button**); **Primary Doctor** (same pattern, Gregory House / GH).
- Generated FROM the record's EMC data. Download = save this card; Share = share it; Print = print it.

## MORE OPEN TASKS (Violetka 2026-06-08 — beyond the Medical card)
- **EMC summary-card expand → reuse canonical:** the click-to-expand I built is custom; reuse
  `buildLinkedCardHtml` / `toggleLinkedCardExpand` / `.linked-summary-card` / `.lsc-expand-body`
  (`_shared.js` ~15522) like the picker was made canonical. (F&R uses its OWN `frToggleMember`.)
- **F&R card offsets (all record pages):** `.fr-section-title` sits @51 on mobile, should be @40
  (design-doc-flagged; the leading `.fr-section-bullet` offset). Full per-element offset/spacing
  pass on the F&R card across profile/record/record-family/record-network. (The "overflow" in a
  naive scan is just hidden `.fr-stats-popover` / `.doc-dropdown` — not real.)
- **Add New Entry / create-new-record form:** currently the "+ Add New Entry" doesn't open the
  create form. Find the canonical entry/create form (`openEntryForm` / ANEF `.anef-entry-form`,
  the create-record flow) that WORKS and wire it EVERYWHERE (all records). "открий къде работи и
  го сложи навсякъде."
- **Life Story (desktop + mobile):** (1) fonts/offsets/sizes wrong — needs the mobile 1:1 +
  consistency pass. (2) Event LOGIC: plan owner adds/creates an event/entry OR sends it to someone
  to fill in; sees who wrote what & when; accept/reject contributions. This is the canonical
  CONTRIBUTOR flow — see memory `contributor_flow_canonical` (Facebook-style: invited contributor
  submits memory + files → PO Accept/Decline → accepted shown permanently; canonical
  `.ftl-contrib-item` in `_data/familyTimeline.js` ~1395). Reuse it for Life Story events.

## Why deferred to fresh context (2026-06-08)
This is a large NEW body of FUNCTIONALITY work (canonical picker wiring, expandable cards, options menu,
wallet card, inline forms) on a CRITICAL medical card. It came at the end of an enormous session — the
mobile 1:1 pass (Contact, sponsored strip across all variants + both JS generators, fonts/icons platform-
wide, vault doc-icons, EMC + med-score reflow, arrow-button multi-variant fix). Implementing functionality
in a depleted state risks regressions on critical info. Do this in a fresh session with the canonical
components (`.ee-contact-picker`, summary-card expand, `.doc-dropdown`) — fast and clean with this spec.
