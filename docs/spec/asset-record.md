# Asset Record — Canonical Spec

_Last updated: 2026-05-26_
_Source: XD design (Single Bank Account - Overview)_
_Status: 🔒 LOCKED — canonical for all Asset & Liability Records_

---

## Overview

Asset Record is the page that opens when a Plan Owner clicks into a single asset (e.g., "My Main Bank Account") from the Assets & Liabilities page. Same structure applies to **Liability Records** (mortgages, loans, etc.) — only content/icons change.

Per EPICS spec:
> Asset Records share the Tab structure: Overview, Document Entries, and Credentials.

XD overrides this with **4 tabs**: Overview | Documents (N) | Credentials | Related Contacts (N).

Black action bar has **4 buttons** per XD: Favorite / Share / Archive / Delete.

---

## Page Architecture

```
┌─ Header (shared) ───────────────────────────────────────┐
│ Logo  |  Welcome back, Sarah!  |  Search Bell Avatar    │
├─ Sidebar ──┬─ Hero Card ────────────────────┬─ AI ─────┤
│  Plan tree │  Back  ←                       │ Assistant│
│            │  [Avatar] My Main Bank Account │ panel    │
│            │           Financial Accounts   │          │
│            │           & Instruments •      │          │
│            │           Bank Accounts        │          │
│            │  • Value/Balance: €10,000      │          │
│            │  • Status: Active              │          │
│            │  • Shared To: [avatars]        │          │
│            │                          [⭐]  │          │
│            │                          [📤]  │          │
│            │                          [📦]  │          │
│            │                          [🗑️]  │          │
│            ├─ Tabs strip ──────────────────┤          │
│            │ [Overview] Docs(4) Cred RC(2) │          │
│            ├─ Cards (Overview) ────────────┤          │
│            │ ▸ Basic Info                  │          │
│            │ ▸ Ownership                   │          │
│            │ ▸ Related Services            │          │
│            │ ▸ Additional Documents        │          │
│            │ ▸ Tasks & Reminders           │          │
│            │ ▸ Shared With                 │          │
└────────────┴────────────────────────────────┴──────────┘
```

---

## 1. Hero Card

### Layout
- **Width:** 600px (canonical middle column)
- **Background:** White glassmorphic gradient (top fades from #FFFFFF → opacity drops down)
- **Border-radius:** 30px
- **Padding:** ~40px top, ~40px left, ~80px right (to clear black bar)

### Left side (content)
- **Back link** (top): `←` arrow + "Back" label → navigates to previous (Assets & Liabilities page)
- **Asset avatar** (centered or left-aligned, top-padded):
  - 80×80 photo / icon (default = type-specific stroke icon at 33% opacity)
  - In 100×100 shadow pad (2-circle pattern, canonical Plan Owner Avatar shadow)
- **Title:** Asset name, Source Serif 4 600, ~28-32px
- **Breadcrumb** (with bullets •): Section • Subcategory
  - e.g., `Financial Accounts & Instruments • Bank Accounts`
  - Inter 14px, opacity 0.6
- **Info rows** (each prefixed with bullet •):
  - **Value/Balance:** €N — Inter 14px label + bold value
  - **Status:** Active / Inactive / Archived — bold color text (Active = #61C553 green, Inactive = grey, Archived = orange)
  - **Shared To:** [mini-avatars overlapping] — 20×20 circles, ring of 2px white

### Right side — Black Action Bar
- **Background:** Solid #000 vertical strip
- **Border-radius:** 0 30px 30px 0 (right-side rounded)
- **Width:** ~60px
- **Position:** Anchored to right edge of hero card, full height
- **Icons (stacked vertically, gap ~30px):**
  1. ⭐ **Favorite** (toggle star — fills gold when active)
  2. 📤 **Share** (opens share modal)
  3. 📦 **Archive** (sinks asset, removes from totals)
  4. 🗑️ **Delete** (confirmation modal)
- **Icon style:** White outline 1.5px stroke, 20×20 viewBox, opacity 0.6 default → 1.0 hover
- **Hover state:** Each icon row shows white background bar behind icon (subtle highlight)
- **Pattern reuse:** Same as `print.html` `.doc-sb-*` sidebar icon bar.

---

## 2. Tabs Strip

### Layout
- **Position:** Below hero card, 10px gap (canonical tabs pad pattern)
- **Container:** White glassmorphic pill, ~600×60px, border-radius 30px
- **Tabs:** Inline horizontal, equal spacing

### Tabs (Asset Record)
1. **Overview** (default, active)
2. **Documents (N)** — N = count of doc entries
3. **Credentials** — login URLs, usernames, passwords
4. **Related Contacts (N)** — N = count of people linked

### States
- **Active tab:** White solid pill, Source Serif 4 600, #000
- **Inactive tab:** Transparent, Inter 400, opacity 0.6 → 1.0 hover
- **Count badge:** Same color/weight as label, parentheses

### Counts behavior
- N updates live when content is added/removed
- Documents tab aggregates docs from all 6 Overview cards
- Credentials tab aggregates creds from all Overview cards
- Related Contacts shows all people linked to ANY card on this Record

---

## 3. Overview Cards (6 canonical)

All 6 cards share the **same 3-state pattern**:

### State 1 — Collapsed
- White glassmorphic gradient pad (canonical accordion-section)
- Title (Source Serif 4 600, ~24px) + Description (Inter 14px, opacity 0.6) on left
- Chevron down asset (`drop-arrow.png`) on right
- Click anywhere on card → Expand to Read mode

### State 2 — Read Mode (Expanded)
- Same pad, chevron up (`drop-arrow-active.png`)
- Title + Description (same as collapsed)
- **"Why It's Important" paragraph** — explanatory text (Inter 16px, line-height 24px, full black)
- **Edit button** top-right (Edit label + pencil-in-circle icon)
- **Card-specific content** (see per-card sections below)
- NO Save button (read only)

### State 3 — Edit Mode (Expanded)
- Same pad, chevron up
- Title + Description (same)
- "Why It's Important" paragraph (same)
- Edit button changes state (or stays — TBD)
- **Card-specific INPUTS** (forms with labels below + (i) info icons)
- **Save button** bottom-right (Save label + arrow-in-circle, canonical)

---

### 3.1 Basic Info

**Description:** Essential information about your bank account.

**Why It's Important:**
> The details you enter here feed directly into your Net Worth overview, connect to inheritance templates, and ensure executors later see the correct account information in one place.

**Read fields:**
- Asset Avatar (centered, ~120×120)
- **Item Name:** "My Main Bank Account"
- **Bank Name:** "Allianz Bank Bulgaria"
- **Account Type:** "Current" / "Savings" / "Investment" / etc. (dropdown enum)
- **IBAN / Account Number:** "AB123848393849"
- **HIGHLIGHTED STRIP (2-column):**
  - Currency (left): EUR / USD / BGN / GBP (dropdown enum)
  - Current Balance (right): 10,000
- **Last updated:** Aug 20, 2025 (auto, lighter text)

**Inline People & Contacts:**
- Section heading "People & Contacts" (centered, opacity 0.5)
- Person Row pills (canonical) — e.g., Rosen Kalinov / My Network • Banker
- Each pill: avatar + name + role/source + ⋯ menu

**Inline Notes & Instructions:**
- Free text paragraph in pill container
- e.g., "I use this account to pay for monthly bills."

**Edit fields (same as Read but as inputs):**
- "+ Add Specific Image" CTA below avatar
- Input fields with labels below + (i) info icons
- "Select Contact" dropdown to add more contacts (Link Related People)
- Notes textarea
- Save button bottom-right

---

### 3.2 Ownership

**Description:** Details about the ownership structure of the bank account.

**Why It's Important:**
> Documenting ownership ensures executors know exactly who has legal claim to this account and in what proportion. This avoids disputes and speeds up inheritance.

**Read fields (TBD — need XD):**
- Primary Owner (link to Person Record — usually Plan Owner)
- Joint Owners (list of Person Records with % share)
- Ownership Type (Sole / Joint / Trust / etc.)

---

### 3.3 Related Services

**Description:** Information about related financial services associated with this account.

**Why It's Important (TBD):**
> Many bank accounts connect to recurring services — direct debits, standing orders, linked cards. Documenting these ensures nothing is missed when transferring or closing the account.

**Read fields (TBD):**
- Linked cards, direct debits, standing orders, autopay subscriptions
- Each as an entry row

---

### 3.4 Additional Documents

**Description:** Supporting documents related to your bank account.

**Read fields (TBD):**
- Document entries (canonical entry-row pattern)
- Account statements, contracts, ID copies
- Upload action

---

### 3.5 Tasks & Reminders

**Description:** Planning, responsibilities & document updates

**Read fields (TBD):**
- Task entries (canonical task pattern from Profile)
- Reminder dates, who's responsible

---

### 3.6 Shared With

**Description:** Who can access this record and what they can see

**Read fields (TBD):**
- People with access (Person Row pills)
- Access level per person (Read / Trigger-based / Legacy Mode)
- Trigger type per person

---

## New Patterns (lock these in DESIGN_SYSTEM_LIVE.md)

### Pattern A: "Why It's Important" Paragraph
- **Where:** Top of every expanded card (both Read and Edit modes)
- **Font:** Inter 16px, line-height 24px, color #000 (full)
- **Purpose:** Explains to Plan Owner WHY they should fill this card — motivates completion
- **Pad:** Sits inside the card pad with normal left/right padding (no special background)

### Pattern B: Highlighted 2-Column Field Strip
- **Where:** Inside expanded card for KEY fields (Currency + Balance, % share + Owner, etc.)
- **Background:** Subtle white strip embedded in card (slightly lighter than card body, ~rgba(255,255,255,0.4) on glass)
- **Layout:** 2 columns side-by-side, each with VALUE/LABEL pair
- **Read state:** Static values
- **Edit state:** Inputs/dropdowns with labels below

### Pattern C: "Last Updated" Timestamp
- **Where:** Below highlighted strip, before People & Contacts
- **Format:** "Last updated MMM DD, YYYY"
- **Font:** Inter 14px, opacity 0.5
- **Auto-updated:** When any field in the card is saved

### Pattern D: Inline People & Contacts in Card
- **Where:** Inside expanded card (after fields), before Notes
- **Heading:** "People & Contacts" centered, Inter 14px, opacity 0.5
- **Content:** Stack of canonical Person Row pills (RK avatar + name + role/source + ⋯ menu)
- **Edit state:** Adds "Select Contact" dropdown below with label "Link Related People" — opens canonical searchable picker

### Pattern E: "Add Specific Image" CTA
- **Where:** Below avatar in Edit mode
- **Visual:** "+" plus icon + "Add Specific Image" label
- **Action:** Opens file upload modal → stores asset-specific photo (different from Plan Owner photo)
- **Read state:** CTA hidden — only shows uploaded image OR default type icon

### Pattern F: Inline Notes & Instructions
- **Where:** Bottom of expanded card
- **Read state:** Free text paragraph in pill container (rounded)
- **Edit state:** Multi-line textarea with same pill shape

---

## Data Architecture

### AssetRecord shape (in `_data/assetsStore.js`)

```js
{
  id: 'asset-bank-main',
  type: 'bank-account',          // → drives icon, breadcrumb
  section: 'financial',          // → drives color
  subcategory: 'bank-accounts',
  name: 'My Main Bank Account',
  avatar: null,                   // null = use type icon; or path to image
  status: 'active',               // active | inactive | archived
  isFavorite: false,
  isArchived: false,
  lastUpdated: '2025-08-20',
  sharedTo: ['person-spouse', 'person-executor'],
  cards: {
    basicInfo: {
      itemName: 'My Main Bank Account',
      bankName: 'Allianz Bank Bulgaria',
      accountType: 'Current',
      iban: 'AB123848393849',
      currency: 'EUR',
      balance: 10000,
      contacts: ['person-rosen-kalinov'],
      notes: 'I use this account to pay for monthly bills.'
    },
    ownership: { /* TBD */ },
    relatedServices: { /* TBD */ },
    documents: [ /* doc entries */ ],
    tasks: [ /* task entries */ ],
    sharedWith: { /* access matrix */ }
  }
}
```

### Cross-references
- `sharedTo`, `contacts`, `sharedWith.people` reference Person Records by ID
- When Person Record changes (name, photo, role) → Asset Record displays updated info automatically
- When Asset value changes → Assets & Liabilities page recalculates totals (canonical analytics flow)

---

## Open Questions / Future Work

1. Type-specific icon library — need SVG for each Asset/Liability type
2. Edit mode visual differentiation — does "Edit" button change appearance when in Edit mode?
3. Card order — confirm canonical order is: Basic Info → Ownership → Related Services → Additional Documents → Tasks & Reminders → Shared With
4. Liability Record — same spec, different Type icons (Mortgage, Loan, etc.) and different field labels in Basic Info
5. Card 3.2-3.6 detailed field specs — need XD for each
