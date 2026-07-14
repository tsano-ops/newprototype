# PlanAfter — Project Context

## 🔴 SOURCE OF TRUTH — READ FIRST EVERY SESSION
The complete product specification (30 Epics, all stories, tasks, acceptance criteria, page lists, role behaviors, sharing logic) lives in:

**`docs/spec/PlanAfter_EPICS_March_2026.md`** (5,241 lines, 360KB)

This is THE master document. Before designing or building anything:
1. Read the relevant Epic section (use Read with `offset` + `limit` — don't load all 5,241 lines)
2. The doc defines what to build; this CLAUDE.md defines how
3. If the doc and existing code disagree → ask Violetka before changing anything
4. Never invent product behavior — check the doc

When Violetka updates the doc, she re-downloads from Google Docs as Markdown and overwrites this file. Diff against git to see what changed.

## What is PlanAfter?
PlanAfter is a life and estate planning SaaS platform. It helps individuals organize, protect, and share their most important information (assets, family, health, legal documents, legacy letters) with trusted people. Target users: individuals and families planning for the future.

## Tech Stack
| Layer | Technology |
|-------|-----------|
| Frontend | React 18 + TypeScript + Vite (port 5173) |
| Styling | Tailwind CSS + custom CSS classes (globals.css) |
| State | Zustand + React Query |
| Forms | React Hook Form + Zod |
| Backend | NestJS + TypeScript (port 4000) |
| Database | PostgreSQL 16 via Prisma ORM |
| Cache | Redis |
| Auth | JWT + Passport (bcryptjs for hashing) |

## Monorepo Structure
```
apps/web/      ← React frontend
apps/api/      ← NestJS backend
packages/shared/ ← Shared TypeScript types & constants
prisma/        ← Database schema (source of truth for all data models)
agents/        ← Multi-agent AI orchestration system
```

## Dev Commands
```bash
docker compose up -d        # Start PostgreSQL + Redis
npm run dev                 # Run both API (:4000) and web (:5173)
npm run dev:api             # API only
npm run dev:web             # Web only
npm run db:generate         # Generate Prisma client
npm run db:push             # Push schema to database
```

## Current Phase
- **Phase 1 COMPLETE**: Auth system (signup, login, email verification, JWT)
- **Phase 2+ IN PROGRESS**: Assets, Vault, Family, Letters, Plan Sharing, AI Assistant, Subscriptions

## Database (Prisma Schema)
The schema at `prisma/schema.prisma` is the single source of truth. 17 models:
- **Core**: User, Profile, RefreshToken
- **Family**: Relationship, FamilyTreeNode, ContactInfo
- **Health**: MedicalRecord, Allergy
- **Personal**: Education, Employment, Belief
- **Assets**: Asset, Liability, Credential, Document
- **Planning**: Task, Letter, PlanShare, AiConversation, AuditLog

Always read the schema before adding new API endpoints or fields.

## Auth Design System
Auth/onboarding screens follow a strict design from Figma. Use CSS classes from `apps/web/src/styles/globals.css`:
- `.auth-input`, `.auth-input-wrap` — form inputs
- `.auth-btn-continue`, `.auth-btn-back` — navigation buttons
- `.auth-source-option` — radio pill selectors
- `.auth-title`, `.auth-subtitle` — text hierarchy
- **Never use Tailwind classes on auth pages** — always use these custom classes
- Assets: `/public/images/onboarding-bg.png`, `/public/images/sarah-fullbody.png`, `/public/icons/planafter-logo.svg`

## Key Conventions
- All features follow NestJS module pattern: Module → Controller → Service → DTO
- Prisma ORM always — never raw SQL
- DTOs use class-validator + class-transformer for validation
- Frontend API calls go through `apps/web/src/lib/api.ts` (axios instance)
- Shared types live in `packages/shared/src/index.ts`

## Mission & Brand Voice
- **Mission:** Proactive end-of-life planning, secure legacy transference, comprehensive post-loss support
- **Positioning:** "PlanAfter is the clear line through unclear times"
- **Tone:** Calm, direct, short sentences, plain words, verbs over adjectives
- **Rules:** No exclamation marks in product copy. Direct "you" language.
- **Key Lexicon:** Plan, map, vault, workspace, roles (Plan Owner, executor, beneficiaries, contributors), clarity, structure, guidance, calm

## User Roles (Critical — affects all features)
- **PlanOwner:** Sole editor, full control. Single-author controlled-distribution model.
- **Executor:** Post-mortem operations, delivery without disclosure, €12/yr Legacy Mode
- **Contributor:** Temporary helper, suggestion-only, scoped tasks, pre-mortem only
- **Beneficiary:** Passive recipient, timed/event-triggered access, €12/yr Legacy Mode
- **Admin:** Internal only, no user plan access
- **Permission Formula:** Access + Task = Contributor/Executor, Access w/o Task = Beneficiary

## Pricing (Draft — needs validation)
- Basic: €100/yr | Premium: €200/yr | Family: €150/€300/yr
- Legacy Mode: €12/yr (post-activation for Executors/Beneficiaries)
- B2B2C: Bulk licenses, negotiated per-organization

## Product Scope (30 Epics — see docs/product/roadmap.md)
- Phase 1 (building now): Auth ✅, Dashboard, Profile, Family, Assets, Vault, Tasks, AI Assistant, Billing, Compliance, Security
- Phase 2 (future): Marketplace, Mobile Apps, Annual Review, Corporate Dashboards, White-Label

## Design Source of Truth
Adobe XD prototypes (password: `PA@w16_20260417` — valid until ~2027-04-17 unless re-issued):

Web:
- Onboarding: https://xd.adobe.com/view/fa887128-6445-45ab-988f-0796a65e579e-afdb/
- Assets & Liabilities: https://xd.adobe.com/view/f080e5bc-46da-4977-b2c7-72ea62221c58-a5d3/
- Emotional Legacy: https://xd.adobe.com/view/ee32d13b-8624-4094-8238-52d338d42e7e-bb61/
- My Profile: https://xd.adobe.com/view/b64d24e4-9f36-4932-8caf-bff7baa9c6a5-e31e/
- My Profile — Tasks & Reminders: https://xd.adobe.com/view/d6e19884-577c-4a6d-abaf-ee4c9a8f8d5c-83b2/
- Vault: https://xd.adobe.com/view/f98be77f-d0ee-40ce-9b20-5b6297563d31-acd8/

Mobile:
- Assets & Liabilities (mobile): https://xd.adobe.com/view/15f58e3b-0a01-45fb-ae8c-375282df6b0b-40a6/

Download & Print:
- My Profile (print): https://xd.adobe.com/view/93d4cf9a-3c3e-495f-b30a-5a4b4a860764-c687/
- Legal Documents (templates): https://xd.adobe.com/view/60d73946-2d19-499f-985d-5560f071364b-3584/

## Dashboard Design System
- **Visual style:** Glassmorphic
- **Card container:** background rgba(255,255,255,0.45), backdrop-filter blur(10px), border-radius 30px, box-shadow 0px 10px 30px #00000029
- **Gradient overlay:** 312px height, linear-gradient(180deg, #FFFFFF 0%, #FFFFFF00 100%)
- **Typography:** Source Serif 4 for headings, Inter 18pt for body
- **Inactive opacity:** 0.33
- **Layout:** Sidebar 300px | Main 600px | Right panel 300px
- **AI Assistant panel:** background #020B66 (dark navy), border-radius 30px

## Team
Team structure and equity details are kept in private internal documents — not in this repository.

## Design System — Single Source of Truth

### The Golden Rule
ALL design values come from Adobe XD exports.
The canonical token file is: `apps/web/src/styles/tokens.css`
NEVER hardcode a value that exists in tokens.css
NEVER create a new color, shadow, radius, or font
without first checking if it exists in tokens.css

### Two Systems Problem — RESOLVED
Previously the codebase had two parallel systems:
- Auth pages: custom CSS with XD-exact values ✅
- Dashboard pages: Tailwind approximations ❌

Going forward: ONE system only.
All new components use tokens.css values.
All existing Tailwind approximations will be
replaced with tokens.css values as we rebuild each component.

### Scaling Rule
Every px value from XD must be wrapped:
`calc(Xpx * var(--s))`
Exceptions: 1px borders, shadow blur values

### XD Artboard
All XD values are at 1920×1080px baseline.

### Component Pattern
Every component from XD has:
- Wrapper (подложка) with its own states
- Elements inside the wrapper
- Each state is FULLY independent — no values carry over
- States: Default, Hover, Pressed, Disabled

### Before Building Any Component
1. Check tokens.css for existing values
2. Search codebase for similar existing component
3. Report findings before writing any code
4. Get confirmation before making changes

### Before Starting Any Session
1. Read this file
2. Read `apps/web/src/styles/tokens.css`
3. Report what you know about the current design system state
4. Ask what component we are working on today

---

## Pattern Recognition Protocol

Every time you identify a repeating design pattern,
you must immediately:

1. Name the pattern clearly
   Example: "Invisible-circle-reveals-on-hover button"

2. Tell me:
   "I identified a new pattern: [name]
   I see it used in: [list files]
   Shall I document it in CLAUDE.md?"

3. After confirmation — add it to CLAUDE.md under:
   ## Known Design Patterns
   with: name, description, files where used,
   CSS implementation

4. Every new component — check Known Design Patterns first.
   If a match exists, use it. Tell me:
   "This component matches pattern: [name]
   I will follow the same logic."

## Known Design Patterns

### Glow Bar Pattern
Every progress bar or strength indicator uses this exact treatment:
- Height: 4px (bare, not scaled — exception to scaling rule for visual weight)
- Border-radius: 4px
- Track background: rgba(0,0,0,0.08)
- Fill inner shadow: inset 0px 1px 0px rgba(255,255,255,0.47)
- Fill outer glow: 0px 0px 6px [color]80 (color at 50% opacity)
- States: Very Weak #FF2C55 / Medium #FF9500 / Strong #61C553

Files where used: `src/components/ui/PasswordStrength.tsx`
Applies to: password strength, plan progress, section completion bars, subscription bar — everywhere.

### Auth Message Pattern
Form-level feedback messages on auth pages use two CSS classes only. Never use inline styles.
- Error: `.auth-error-message` — `#FF2C55` text, `rgba(255,44,85,0.08)` background, `3px solid #FF2C55` left border
- Success: `.auth-success-message` — `#61C553` text, `rgba(97,197,83,0.08)` background, `3px solid #61C553` left border

Files where used: `Login.tsx`, `SignUp.tsx`, `ForgotPassword.tsx`
Applies to: all auth and onboarding pages.

### Two-Layer PNG Icon Crossfade Pattern
XD-exported icons with separate default + hover alpha variants. Never fake the hover state — use BOTH files.
- File naming: `icon.png` (default, low-alpha outline, max α ≈ 128) + `icon-hover.png` (hover, full-alpha solid white, max α = 255), plus `@2x` versions
- HTML: two stacked `<img>` layers in a `<span class="profile-bar-icon">` wrapper, classes `icon-default` + `icon-hover`
- CSS: crossfade via `opacity` transition 0.2s ease-out. Default icon opacity 1 → 0 on wrap hover; hover icon opacity 0 → 1
- Mobile: override `!important` to keep default visible on touch (no hover state)
- Anti-patterns: NO `filter: brightness`, NO `mask-image` tricks, NO alpha pre-processing, NO SVG redraws — CSS can't recover alpha that isn't in the PNG

Files where used: `html-prototype/profile.html` (Add Family / Download / Share on black bar)
Full spec: `docs/design/DESIGN_SYSTEM_LIVE.md` → Two-Layer PNG Icon Crossfade Pattern.

### Glass Circle Solidifies on Hover Pattern
Sidebar icon buttons use a glass circle that solidifies on hover:
- Default: 60×60px circle, `rgba(255,255,255,0.33)`, border 1px solid `rgba(255,255,255,0.33)`
- Hover: `background: #FFFFFF`, `border-color: #FFFFFF`, transition 0.3s ease-out
- Icon: 20×20px, stroke `#000` 1.5px, round cap/round join, centered
- Gap between buttons: 20px

Files where used: `html-prototype/print.html` (doc-sb-download, doc-sb-print)
Applies to: all sidebar icon buttons in document preview and similar contexts.

### Destructive Action Confirmation Pattern (`showSystemPopup`)
LOCKED 2026-05-25 — universal across the platform for ANY Archive / Delete / destructive action.

**Always use `window.showSystemPopup` (exposed globally in `_shared.js` line 4299).** Three flavor patterns:

**1. Delete (IRREVERSIBLE — always confirm):**
```js
window.showSystemPopup({
    title: 'Delete [ItemType]',          // 'Delete Asset', 'Delete Entry', etc.
    discardLabel: 'Cancel',
    body: 'Are you sure you want to delete this [item]? This action cannot be undone!',
    actionLabel: 'Delete',
    onAction: function() { /* remove from DOM + store */ }
});
```

**2. Archive (REVERSIBLE — confirm with informative body):**
```js
window.showSystemPopup({
    title: 'Archive [ItemType]',
    discardLabel: 'Cancel',
    body: 'Archived [items] stay available in your records but stop counting in your completion stats and analytics, and won’t trigger reminders. You can unarchive them anytime.',
    actionLabel: 'Archive',
    onAction: function() { /* toggle archived state */ }
});
```

**3. Unarchive — NO confirmation needed.** It's a fully reversible action with no information loss. Just toggle the state immediately on click.

**Existing wrappers (don't reinvent):**
- `window.showDeleteEntryPopup(onConfirm)` — for entries
- `window.showDeleteFilePopup(onConfirm)` — for files
- `window.showDeleteDocumentsPopup(onConfirm)` — for multi-doc selections
- `window.showArchiveEntryPopup(onConfirm)` — for entries
- `window.showArchiveDocumentsPopup(onConfirm)` — for multi-doc selections

When creating a new wrapper, follow the exact body-text template above. The "stay available / stop counting / can unarchive anytime" copy for Archive is part of the canonical UX — don't paraphrase.

**Cleanup rule for destructive actions on tiles/cards:** if the element being deleted has a sibling/child panel that was moved to `<body>` (e.g. `.aa-tile-options` for tile dropdowns), remove the panel too. The tile holds a back-reference (`tile.__optionsPanel`) — call `panel.remove()` before `tile.remove()`.

### Tile Archived State Pattern (`.aa-tile.is-archived`)
LOCKED 2026-05-25 ("идеално, запомни това"). Universal for ANY tile/card with an Archive option.

**Tile changes on Archive click:**
- Status text: green "Active" → orange "Archived" (`#FF9500`)
- Status dot: green → orange
- Avatar + name + subcategory + footer → `opacity: 0.4` (transition 0.2s ease-out)
- Auto-removes favorite star (archived items CANNOT be favorited — Archive wins; mutual exclusion enforced in `toggleArchive`)

**Dropdown panel transformation:**
- Panel height: 270 → **170** (per XD: width 150 height 170)
- Favorite + Share items: HIDDEN
- Archive label text: "Archive" (black) ↔ "Unarchive" (orange) — action-verb pattern, matches existing `/^(Archive|Unarchive)$/` regex used elsewhere in platform
- Archive icon: inline SVG (black) ↔ `img/archive-orange.png` (orange, XD-supplied)

**Asset naming:**
- `img/archive.svg` — outline black-stroke action icon (default)
- `img/archive-orange.png` + `@2x` — XD pre-colored orange variant (archived state)
- `img/unarchive.svg` — exists for non-tile-dropdown contexts (kept for compat, not used here)

**Implementation files:**
- `_shared.css` lines ~23413+ → `.aa-tile.is-archived` rules + `.aa-tile-options.is-archived` panel rules
- `_shared.js` `toggleArchive(tile)` function — toggles class, swaps status text node "Active" ↔ "Archived", auto-clears favorite

**Universal rule:** any record/asset/document/entry with both Favorite + Archive actions MUST enforce mutual exclusion (Archive auto-clears Favorite). Past-tense status labels ("Archived") work for STATUS DISPLAY; action labels ("Unarchive") work for DROPDOWN MENUS.

Full spec: `docs/design/DESIGN_SYSTEM_LIVE.md` → "Archived state — `.aa-tile.is-archived`".

### Universal Dropdown Menu Pad Pattern (`.doc-dropdown`)
EVERY dropdown menu pad across the entire platform uses the SAME 7 values + the SAME body-append strategy. Locked by Violetka 2026-05-25: "ето това е - навсякъде това е подложката за тези менута".

**The 7 values:**
```css
position: fixed;                                  /* MUST be fixed, NOT absolute */
background: rgba(255, 255, 255, 0.5);
border: 1px solid #FFFFFF;
border-radius: 25px;
box-shadow: 0px 10px 20px #00000014;
backdrop-filter: blur(10px);
-webkit-backdrop-filter: blur(10px);
```

**Critical implementation detail — APPEND TO BODY:** The dropdown MUST be appended to `document.body` via JS on open, NOT rendered as a child of a backdrop-filtered element. If it lives inside a parent that already has `backdrop-filter` (e.g. `.aa-tile`, `.sidebar-surface`), the child's blur sees the parent's already-filtered output and degrades to "white-transparent overlay" instead of proper frosted glass. By appending to `<body>` + `position: fixed`, the dropdown's `backdrop-filter` sees the clean page background → diffuse outlines, no readable text. Position is calculated from anchor element's `getBoundingClientRect()` and updated on scroll/resize.

**Item row pattern (`.dd-row` / `.aa-tile-opt`):**
- Flex row, 50 tall, `justify-content: flex-end`
- Label: `margin-right: 5px → 15px` on hover (text pulls 10 px LEFT, transition `0.2s ease-out`)
- Icon container: 50×50 with `::before` pseudo creating the white hover circle (`opacity: 0 → 1`, transition `0.2s ease-out`)
- Both animations fire together as one combined hover motion

**Trigger row at top of panel** (mirrors the parent ⋯ icon position) must have a click handler that closes the panel — otherwise clicking the same ⋯ icon while the panel is open does nothing (the panel covers the parent's actual dots-menu element).

Files where used:
- `.doc-dropdown` — `profile.html` Photo Dots Menu (Change Photo / Reposition / Delete Photo)
- `.aa-tile-options` — `assets.html` Asset/Liability tile Options (Favorite / Share / Archive / Delete)

**Applies to:** ALL dropdown menus across the platform — current + future. Before building any new dropdown, pull from `.doc-dropdown`, append to body, done. No reinvention, no per-page variants.

Full spec + failed-iterations list: `docs/design/DESIGN_SYSTEM_LIVE.md` → Universal Canonical — ALL Dropdown Menu Pads.

### Drop Arrow (8×4 PNG Chevron) Pattern
Unified chevron treatment for ALL expandable parents — sidebar nav groups, accordion section headers, DOB dropdowns, and any future dropdown/accordion trigger. Same asset, same size, same state logic everywhere.

- **Size:** 8×4px (never scaled, never redrawn, never inline SVG)
- **PNG assets (4 files, retina pair × 2 states):**
  - Default: `img/drop-arrow.png` + `img/drop-arrow@2x.png`
  - Active/Expanded: `img/drop-arrow-active.png` + `img/drop-arrow-active@2x.png`
- **Position:** absolute, pinned to the right edge of the parent (right:20 typical, varies per container), vertically centered on the visual text baseline (NOT the bounding box center — the cap-height center of the adjacent label)
- **States:** Default → Hover-Tap-Hold (same position, same default asset) → Open/Expanded/Active (same position, **asset SWAP only — `drop-arrow.png` → `drop-arrow-active.png`**, NEVER `transform: rotate()`)
- **Transition:** `transition: background-image 0.3s ease-out;` — crossfade asset swap. The rotation is baked into the active asset, NOT done via CSS rotate.
- **State trigger:** parent receives `.open`, `.active`, or equivalent class → chevron responds

**Files where used:**
- `.nav-item .nav-chevron` — sidebar nav (Me, Family & Network / My Plan / Post-Loss Support)
- `.accordion-chevron` — accordion section headers (Essential Info, Contact Info, Personal, Documents, etc.)
- `.ei-dob-chev` — DOB Year / Month / Day trigger dropdowns

**Applies to:** every expandable row, accordion header, dropdown trigger, and any future similar UI across the whole platform.

**Rule:** Before adding any new chevron/dropdown arrow, check this pattern first. Never hardcode a different size, asset, or state logic. If XD shows a chevron, it's THIS pattern — use it.

Full spec: `docs/design/DESIGN_SYSTEM_LIVE.md` → Drop Arrow Pattern (to be created).

### Coloured Liquid-Glass Status Circle Pattern (LOCKED 2026-07-07)
Every glass status circle (Account Health stepper dots, header utility buttons) uses ONE chrome — the utility-btn frame:
- **Fill:** colour at 18% alpha (`COLOR + '2E'`) for stateful circles; `rgba(255,255,255,0.33)` for neutral ones
- **Frame:** NO CSS border. Drop shadow `0px 10px 20px rgba(0,0,0,0.08)` + `backdrop-filter: blur(10px)`
- **Gradient ring (MANDATORY):** the XD "circle - Outline" asset as an INLINE SVG child (`.btn-outline` / `.ah-dot-outline`, absolute inset 0) — white→transparent→white diagonal linearGradient (stops 0 / 0.133 / 0.856 / 1). It is never a CSS border, so it never shows in computed border values — audit by looking for the SVG child.
- **Glyph/icon:** solid state colour, `position:relative; z-index:1` above the ring
- **Rest state:** mono via `filter: grayscale(1) brightness(1.02)`; hover reveals colour (`filter:none`) — social-icons pattern
- **Connector lines never pass under the circles** (glass is translucent): line spans only the gap (`right: calc(50% + 28px); left: calc(-50% + 28px)`)
- Component typography (Account Health): title 600 20/24 · explanatory lines 400 14/17 @0.5 · step names 400 12/15 @0.5

Files where used: `settings.html` Account Health stepper (`.ah-step-dot`), header `.utility-btn` circles on all pages.
Full spec: `docs/design/DESIGN_SYSTEM_LIVE.md` v21.66-69.

### Print Family Member Card Pattern
White pad 600×120px (border-radius 60px) → avatar outer 80×80 (opacity 0.33) → photo 60×60 → life dot 8×8 (green #61C553 alive, red #FF2C55 deceased) → name 600 20px/24px → role normal 12px/15px → DOB/Age or Date of Death → role badge. Deceased members get "In Memory" badge in #FF0000 at right.

Files where used: `html-prototype/print.html` pages 4-5
Applies to: all family member cards in print document.

### Print Document Status Indicator Pattern
Three status variants for document/file cards: Digital File & Location (green #61C553), Digital File (blue #667EEA), Location (orange #FF9500). Each has: status label (10px/12px, opacity 0.5, text-align right, white-space nowrap) + colored dot 8×8 + circle 60×60 with colored border + document icon 16×20 inside + title 600 16px/20px + type normal 12px/15px + updated date opacity 0.5.

Files where used: `html-prototype/print.html` page 5
Applies to: all document cards in print document and potentially vault items.

### Print Allergy Severity Bar Pattern
Pill bar: variable width × 30px, border-radius 15px, background = severity color (#FF2C55), box-shadow: inset 0px 1px 0px #FFFFFF47 + 0px 0px 6px [color]. Contains: white dot 4×4 (left+13, vertically centered) → allergy name (600 12px/15px, #FFF) → severity level (normal 12px/15px, #FFF, opacity 0.5, text-align right). Bar width reflects severity: Mild = shorter (190px), Severe = longer (316px).

Files where used: `html-prototype/print.html` page 6
Applies to: allergy bars, potentially any severity/rating indicator.

### Print Content Page Template Pattern
Every print content page has identical repeating elements in this order:
1. Logo pill with unique gradient ID (print-logo-grad-pN)
2. Section title "My Profile" (class print-section-title)
3. Profile photo (class print-owner-avatar synced across pages)
4. Name pad → "Sarah Johnson" → "Plan Owner" → "Verified" + check badge
5. Green plan bar
6. LEFT COLUMN (left:120): Section heading (600 36px/44px) + description text (normal 16px/24px, width:320px)
7. RIGHT COLUMN (left:520+): Section-specific data fields and content
8. Footer: disclaimer + Document Created date/time + Page number (starts at 2, cover=1)

Files where used: all print.html content pages (2-24)
Applies to: creating any new print document page autonomously.

### Plan Owner Avatar Sync Pattern
Plan Owner photo is a **single source of truth**. Rendered everywhere the Plan Owner appears (header, sidebar, profile card, dashboard poster, Essential Info, print document all pages, family tree, shared-to lists, other people's records when the Plan Owner is referenced). All places sync simultaneously from `window.planOwnerPhoto`.

**Rule:** Has photo → render photo. No photo → render initials fallback (first letter of first name + first letter of last name, uppercase, no dots — e.g. `Sarah Johnson` → `SJ`).

**Core styling (invariant across all sizes):**
- Font-weight: 600
- Font-color: rgba(0,0,0,0.4)
- Letter-spacing: 0.05em
- user-select: none
- border-radius: 50%
- Centered via flexbox
- Life indicator dot 8×8 shown regardless of photo/initials (#61C553 alive / #FF2C55 deceased)

**Background variants:**
- **Plan Owner (canonical):** `#FFFFFF` — used in header, sidebar, profile card, dashboard hero, print, Essential Info
- **Other people** (family members, shared-to, contacts): `rgba(0,0,0,0.08)`

**Font family: Source Serif 4 everywhere** (confirmed 2026-04-14 — Inter usage in older CSS was removed). Size ≈ 40% of diameter:
- XS 40×40 → 14/18 Source Serif 4 (sidebar module-row, shared-to, mobile identity)
- S 44×44 → 18/24 Source Serif 4 (mobile identity alt, family compact card)
- M 60×60 → 24/33 Source Serif 4 (profile card, Essential Info, header button, print content pages, family summary)
- L 80×80 → ~32/40 Source Serif 4 (profile page hero, inside 100×100 shadow pad)
- XL 180×180 → 64/72 Source Serif 4 (print document cover page)

**Sync targets (kept in `_shared.js`):**
- Existing IDs: `#headerAvatarImg`, `#profileAvatarImg`, `#eiReadAvatar`, `#eiAvatarPreview`, `#identityAvatarImg`, `#settingsAvatarImg`
- To add: `#dashboardPosterImg`, `.print-owner-avatar` (class-based — all 7 print pages), `.avatar-plan-owner` (universal class for any future Plan Owner avatar reference)

**Hover/edit state:** Proposed — needs XD confirmation before implementation. Only active on editable locations (Essential Info avatar, Dashboard poster) — NOT on read-only references (header, print, sidebar).

Files where used: all prototype pages. Full spec: `docs/design/DESIGN_SYSTEM_LIVE.md` → Plan Owner Avatar.

### Record Action-Bar Icon Pattern (LOCKED 2026-06-03)
The right-edge black action bar on EVERY record type (My Profile, person, pet, network, **and asset**) uses ONE identical icon mechanism. Asset is NOT special.
- **Layers** (stacked SVG `<img>` in `.profile-bar-icon`): `.icon-default` = SVG `stroke="#fff" opacity="0.5" stroke-width="1.5"` (grey on black — the 0.5 is BAKED into the SVG); `.icon-hover` = SVG `stroke="#fff"` (full white); `.icon-active` (Favorite/Archive only) = colored (red star favorited / orange archive → "Unarchive").
- **Crossfade** (desktop + mobile, identical everywhere): default shown → `:hover` swaps default→0, hover→1 (white) → `.is-active` shows colored active; active stays colored on hover.
- **HARD RULES** (each is a bug that had to be caught):
  1. NEVER the PNG "white@0.5 trick" — PNG strokes are thinner/paler than SVG and read wrong vs My Profile. Use real SVGs.
  2. NEVER double-dim: the span `.profile-bar-icon` MUST be `opacity:1`; the 0.5 grey lives ONLY in the SVG. (span 0.5 × icon 0.5 = 0.25 = the "too pale" bug.)
  3. MOBILE: the generic block (`_shared.css` ~16399) `!important`-kills the hover crossfade; you MUST restore it in `_mobile.css` for ALL record types, **never** `:not(.page-record-asset)`, and active-aware (favorited/archived stay colored on hover).
- **Files:** `star.svg`/`-hover`/`-active`; `share.svg`/`-hover` + `trash.svg`/`-hover` (reused from person bar); `archive-bar.svg`/`-hover`/`-active` (orange) — **NOT** `archive.svg` (that is the BLACK vault/dropdown icon, never overwrite).
- This SUPERSEDES the PNG approach for action bars. Full spec: memory `action_bar_icon_canonical`.

### Mobile = Desktop Fonts + Never-Exclude-Asset (LOCKED 2026-06-03)
- **Mobile content fonts are 1:1 with desktop everywhere.** The `_shared.css` "one tier down" font map (~15363, rules 15900-16600) shrinks them — restore in `_mobile.css` (CONTENT classes global `.middle-col .X`; HEADER classes scoped `body:has(#page-profile) .X`). The bespoke mobile dashboard is the ONLY exception (intentional smaller fonts). Self-audit method: gather every `.middle-col` text element's size by class on desktop → mobile → diff → restore shrunk ones. Run it proactively.
- **Never exclude the asset record** (`:not(.page-record-asset)`) from record-page fixes — it's a record type like the others. The exclusions caused the `profile-path` 14-vs-12 and hover-not-white bugs. Default = same treatment; deviate only with a documented reason. Full spec: memory `mobile_fonts_1to1_and_no_exclude_asset`.

---

## Design System — Living Document Protocol

### The Living Design System File
All confirmed design patterns, components, and tokens are recorded in:
`docs/design/DESIGN_SYSTEM_LIVE.md`

This file is your persistent memory across sessions.
Read it at the START of every session before doing anything else.
Update it after every confirmed pattern or component implementation.

### Session Start Protocol
At the start of EVERY session:
1. Read CLAUDE.md (this file)
2. Read `docs/design/DESIGN_SYSTEM_LIVE.md`
3. Report: "Session started. Design system status: Last confirmed component: [name] | Open issues: [count] | Pages completed: [list] | What would you like to work on today?"

### Session End Protocol
At the end of every session (or when I say "save progress"):
1. Update `docs/design/DESIGN_SYSTEM_LIVE.md` with new patterns, components, pages status, issues
2. Make a git commit: `git commit -m "design: [what was done today]"`
3. Report: "Session saved. Updated: [list of changes]"

### Pattern Discovery Protocol
When you spot a NEW repeating pattern:
1. Stop immediately
2. Say: "New pattern detected: [name] — Description: [what] — Seen in: [files] — Should I add to DESIGN_SYSTEM_LIVE.md?"
3. Wait for confirmation. Add only after confirmed.

### Inconsistency Detection
When you spot the SAME component implemented differently:
1. Say: "Inconsistency detected: [component] — Correct: [file] — Wrong: [file] — Should I fix?"
2. Wait for confirmation. Fix only after confirmed.

---

## Full Context
See `docs/CONTEXT.md` for complete company, product, business, and technical documentation.
