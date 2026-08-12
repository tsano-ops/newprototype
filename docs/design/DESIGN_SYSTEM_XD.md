# PlanAfter — Design System (XD Source of Truth)

> **Status: DRAFT — awaiting Violetka's approval.**
> Every value below is extracted from the approved Adobe XD prototypes
> and the live HTML prototype (`html-prototype/`).
> Nothing here is invented — if a value isn't from XD, it doesn't belong.

---

## 1. Foundations

### 1.1 Typography

**Two font families only.**

| Family | Role | Where |
|---|---|---|
| **Source Serif 4** (serif) | Display headings, identity names, avatar monograms | Greeting H1, identity name, avatar initials |
| **Inter** (sans-serif) | Everything else | All UI text |

**Weight scale:** `400` body/labels · `500` Serif headings · `600` titles/names/buttons/active · `700` featured numeric values

**Type ramp (confirmed from XD):**

| Role | Font | Weight · Size/Line | Color | Opacity |
|---|---|---|---|---|
| Page greeting (H1) | Source Serif 4 | 500 · 24/33 | #000 | 1 |
| Identity name | Source Serif 4 | 500 · 20/28 | #000 | 1 |
| Card title (H2) | Inter | 600 · 20/24 | #000 (#FFF on dark) | 1 |
| Section title (H3) | Inter | 600 · 16/24 | #000 | 1 |
| Nav label | Inter | 600 · 16/24 | #000 | 1 |
| Featured title | Inter | 700 · 18/23 | #FFF | 1 |
| Body / description | Inter | 400 · 14/17 | #000 | 1 (0.5 secondary) |
| Value (input/number) | Inter | 600 · 16/20 | #000 | 1 |
| Field label | Inter | 400 · 12/15 | #000 | 0.5 |
| Button label | Inter | 400 · 16/24 | #000 / #FFF | 1 |
| Compact button | Inter | 600 · 14/17 | #000 | 1 |
| Dropdown row | Inter | 400 · 12/15 | #000 | 1 |
| Caption / timestamp | Inter | 400 · 10/12 | #000 | 0.5 |
| Micro | Inter | 400–700 · 11 | #000 | 0.6 |

**Letter-spacing:** `0` everywhere, except avatar monograms (`0.05em`) and featured title (`-0.01em`).

---

### 1.2 Color

**Text = `#000000` + opacity steps:**

| Opacity | Role |
|---|---|
| 1.0 | Primary text, values |
| 0.6 | Secondary labels |
| 0.5 | Captions, field labels, timestamps, subtitles |
| 0.4 | Muted text, avatar initials color |
| 0.33 | Inactive elements, sidebar glass |
| 0.16 | Dashed borders |
| 0.08 | Track fills, faint dividers |

**5 Plan-category colors:**

| Category | Hex |
|---|---|
| Assets & Liabilities | `#BC8D53` |
| Emotional Legacy | `#D75C5C` |
| Body & Health | `#3E8B70` |
| Goals & Aspirations | `#826B96` |
| Will & Legal Actions | `#B62818` |

**Status / semantic:**

| Hex | Name | Usage |
|---|---|---|
| `#61C553` | Success green | Alive dot, verified badge, strong strength, active status |
| `#FF2C55` | Error red | Deceased dot, delete actions, weak strength, high priority |
| `#FF9500` | Warning orange | Archived status, medium priority, pending |
| `#657EEA` | Info blue | Low priority, URL text, beneficiary pill |
| `#667EEA` | AI accent | AI badges, AI status dot |
| `#FF0000` | Alert red | Notification dot, "In Memory" badge, popup action button |
| `#020B66` | AI navy | AI Assistant panel background only |

**Subcategory colors (Assets/Liabilities):**

| Subcategory | Hex |
|---|---|
| Financial Accounts / Bank | `#AF52DE` |
| Crypto | `#6366F1` |
| Real Estate | `#3B82F6` |
| Vehicles | `#22C55E` |
| Digital & Online | `#FBBF24` |
| Personal Property | `#F97316` |
| Business | `#EF4444` |
| Intellectual Property | `#DC2626` |
| Debts & Loans | `#DC2626` |
| Bills | `#F97316` |
| Legal & Tax | `#FBBF24` |
| Other | `#9CA3AF` |

---

### 1.3 Spacing

**Scale:** `40 · 30 · 20 · 16 · 14 · 12 · 10 · 8 · 6 · 4 · 2`

| px | Role | Usage |
|---|---|---|
| 40 | Macro rhythm | Gap between stacked cards (→30 on mobile) |
| 30 | Frame unit | Card inner padding (top/left/right), edge air |
| 20 | Component unit | Tab gap, twin-card gap, section header above |
| 10 | Tight gap | Tabs → first card, section header below |
| 4 | Micro | Label → value gap |

**Card inner padding:** `30px 30px 0 30px` (bottom = 0, content supplies it).

---

### 1.4 Glassmorphism

Three alpha tiers. Blur always `10px`. Border always `1px solid #FFFFFF`.

| Surface | Background | Radius | Shadow |
|---|---|---|---|
| Sidebar / nav | `rgba(255,255,255,0.33)` | — | — |
| Dashboard card | `rgba(255,255,255,0.45)` | 30 | `0px 10px 30px #00000029` |
| Dropdown pad | `rgba(255,255,255,0.5)` | 25 | `0px 10px 20px #00000014` |

**Middle-column cards (record pages):**

| State | Background |
|---|---|
| Default | `rgba(255,255,255,0.12)` |
| Self (Plan Owner) | `rgba(255,255,255,0.20)` |
| Hover | `rgba(255,255,255,0.35)` |

**Gradient overlay:** `linear-gradient(180deg, #FFFFFF 0%, rgba(255,255,255,0) 100%)` — top half of card, radius 30 30 0 0.

---

### 1.5 Border-radius

| Value | Usage |
|---|---|
| 50% | All circles, avatars, dots |
| 60 | Large pill cards (120px tall) |
| 30 | Cards, panels, main surfaces |
| 25 | Dropdown pads, buttons |
| 20 | Sub-panels, inner pads |
| 15 | Pills, severity bars |
| 10 | Auth error messages, dropdown panels |
| 4 | Progress bars |

### 1.6 Shadows

| Shadow | Usage |
|---|---|
| `0px 10px 30px #00000029` | Glass cards, avatar pads |
| `0px 10px 20px #00000014` | Dropdown pads |
| `inset 0px 1px 0px #FFFFFF47, 0px 0px 6px [color]80` | Glow bar fill |
| `inset 0px 0px 6px #00000029` | Plan strip |

### 1.7 Transitions

| Timing | Usage |
|---|---|
| `0.1s ease-out` | Nav items |
| `0.2s ease-out` | Standard hover (buttons, icons, crossfade) |
| `0.3s ease-out` | Glass circle solidify, sidebar |
| `0.6s ease-out` | Tap → success, module expand |

---

## 2. Components

### 2.1 Two-Circle Avatar

Outer halo + inner photo/initials circle.

| Property | Value |
|---|---|
| Outer background | `#EDEDED` |
| Inner background | `#FFFFFF` |
| Inner = 75% of outer | 40/30 · 60/45 · 80/60 · 100/75 · 180/135 |
| Life dot | 8×8, `#61C553` alive / `#FF2C55` deceased |
| Initials font | Source Serif 4 600, size ≈ 40% of inner |
| Initials color | `rgba(0,0,0,0.4)` |
| Letter-spacing | `0.05em` |
| Line-height | `1` (prevents vertical drift) |
| Text-indent | `0.05em` (compensates trailing letter-spacing) |

**Plan Owner variant:** inner bg `#FFFFFF`.
**Other people:** inner bg `rgba(0,0,0,0.08)`.

---

### 2.2 Arrow Button (Pill-Expand-On-Hover)

Universal forward-action button: Save, Continue, Add, Send Gift, etc.

**Anatomy:** `[Label] — [10px gap] — [dash 10×1.5] — [5px gap] — [Circle 60×60 + Arrow 9×16]`

| State | Pill | Dash | Circle | Arrow | Label |
|---|---|---|---|---|---|
| Default | none | 10px | 1px solid #000 | centered | static |
| Hover | extends ±30px, bg #FFF | 10→30px | border transparent | translateX(-5px) | color swaps |
| Inactive | — | opacity 0.33 | opacity 0.33 | opacity 0.33 | opacity 0.33 |

**Critical rule:** Circle RIGHT EDGE is the fixed anchor — never moves.

---

### 2.3 Back Button (Circle-Reveal-On-Hover)

**Anatomy:** `[Pad 60×60] [Arrow 9×16] [Text]`

| State | Pad bg | Arrow | Text |
|---|---|---|---|
| Default | transparent | visible | static |
| Hover | `#FFFFFF` | no move | shifts +20px right |

---

### 2.4 Glass Card `.dashboard-card`

```
background: rgba(255,255,255,0.45);
backdrop-filter: blur(10px);
border: 1px solid #FFFFFF;
border-radius: 30px;
box-shadow: 0px 10px 30px #00000029;
padding: 30px 30px 0 30px;
```

Gradient overlay: `.card-gradient` — top half, white→transparent, radius 30 30 0 0.

---

### 2.5 Universal Dropdown `.doc-dropdown`

**7 locked values:**
```
position: fixed;
background: rgba(255, 255, 255, 0.5);
border: 1px solid #FFFFFF;
border-radius: 25px;
box-shadow: 0px 10px 20px #00000014;
backdrop-filter: blur(10px);
-webkit-backdrop-filter: blur(10px);
```

**Must append to `<body>`** — never inside a backdrop-filtered parent.

Row: `.dd-row` 50px tall, label pulls 10px left on hover, icon 50×50 circle reveals.

---

### 2.6 System Popup `showSystemPopup()`

| Element | Spec |
|---|---|
| Backdrop | full screen, `rgba(255,255,255,0.20)` + `blur(10px)` |
| Modal | 400px wide, glass, radius 30, gradient overlay 400×127 |
| Attention icon | 50×40 `img/attention.png` |
| Title | Inter 600 20/24 |
| Close X | 20×20 `img/cancel.svg`, opacity 0.5→1 |
| Body | Inter 600 16/24 |
| Action button | `#FF0000` red circle 60×60 + white arrow |
| Discard button | 140×60 bordered pill |

**14 registered variants:** Delete (Entry, File, Documents, Email, Phone, Social, Address, Credential, Contact, Task, Document), Archive (Entry, Documents), Unsaved Changes.

---

### 2.7 Input Field (Edit Form Standard)

| Property | Value |
|---|---|
| Height | 60px |
| Bottom border default | `1px solid rgba(0,0,0,0.33)` |
| Bottom border hover/focus | `1px solid #000` |
| Bottom border error | `1px solid #FF2C55` |
| Value font | Inter 600 16/24 |
| Label | Inter 400 12/15, opacity 0.5, 4px below |
| Content width | 400px in 600px card (100px L/R inset) |
| Placeholder | same 600 weight as value, opacity 1 |

---

### 2.8 Glow Bar (Progress / Strength)

```
height: 4px;
border-radius: 4px;
track: rgba(0,0,0,0.08);
fill shadow: inset 0px 1px 0px #FFFFFF47, 0px 0px 6px [color]80;
```

| Level | Color |
|---|---|
| Weak / High priority | `#FF2C55` |
| Medium | `#FF9500` |
| Strong / Active | `#61C553` |

---

### 2.9 Profile Tabs

| Property | Value |
|---|---|
| Height | 50px |
| Radius | 30px |
| Width | fit-content |
| Gap between tabs | 20px |
| Active pill padding | 0 30px each side |
| Active font-weight | 600 |
| Inactive font-weight | 400 |
| Pill transition | left + width 0.3s ease-out |
| Edge margin (inactive) | 20px |
| Edge margin (active) | 0 (pill IS the spacing) |
| Gap to next card | 10px |

---

### 2.10 Sidebar Nav Item

**Container:** 300×50px

| State | Container bg | Active bar | Circle bg (50×50) | Label left | Chevron |
|---|---|---|---|---|---|
| Default | transparent | hidden | opacity 0 | 70px | drop-arrow.png (▼) |
| Hover | opacity 1 | visible (3×40 #000) | opacity 0.5 | 75px (+5) | drop-arrow.png (▼) |
| Active | opacity 1 | hidden | opacity 1 | 70px | drop-arrow-active.png (▲) |

---

### 2.11 Entry Row (Universal)

| Element | Spec |
|---|---|
| Icon circle | 60×60, 1px border (status color), white bg |
| Glyph | 20×18–20, per-category icon |
| Title | Inter 600 16/20 |
| Sub-line | Inter 400 12/15, bullet sep 4×4 |
| Tertiary | Inter 400 12/15, opacity 0.5 |
| Status badge | Inter 400 10/12, opacity 0.5, 8×8 dot |
| ⋯ menu | 3×3 dots, opacity 0.3→1 |
| Default bg | `rgba(255,255,255,0.5)` |
| Hover bg | `rgba(255,255,255,1.0)` |

**Status colors:** Green `#61C553` (both) · Blue `#667EEA` (digital) · Orange `#FF9500` (location)

---

### 2.12 Searchable Picker

Every dropdown is searchable. Auto-focus on open, real-time filter, reset on close. No magnifier icon — placeholder "Type to search..." is the affordance.

---

### 2.13 Drop Arrow Chevron (8×4 PNG)

**4 files:** `drop-arrow.png` + `@2x` (default) · `drop-arrow-active.png` + `@2x` (expanded)

**Rule:** Asset swap only. NEVER CSS `transform: rotate()`. The rotation is baked into the active PNG.

---

### 2.14 Two-Layer PNG Icon Crossfade

For XD-exported icons with default (low-alpha) + hover (full-alpha) variants. Stack both `<img>` and crossfade via opacity 0.2s ease-out.

**Anti-patterns:** Never `filter: brightness()`, never `mask-image`, never redraw as SVG.

---

### 2.15 AI Assistant Card

| Property | Value |
|---|---|
| Size | 600 × 400 (min-height) |
| Background | `#020B66` (navy) |
| Border-radius | 30 |
| Video | `ai-particles.mp4`, loop, screen blend, z:3 |
| Bubble bg | `rgba(255,255,255,0.25)` + `blur(20px)` |
| Bubble radius | 20 20 20 0 |
| Bubble text | Inter 400 14/17 #FFF |
| Input default | `rgba(255,255,255,0.16)`, border `rgba(255,255,255,0.33)` |
| Input focus | solid `#FFFFFF`, text `#000`, caret `#333366` |
| Send/Attach | 50×50, glass → solid white on press |
| AI dot color | `#667EEA` |

---

### 2.16 Twin-Column Cards (Tasks + Activity)

| Property | Value |
|---|---|
| Card size | 290×332 each |
| Gap | 20px (290+20+290 = 600) |
| Padding | 30 30 0 30 |
| Gradient height | 166 (≈ ½) |
| Footer | rounded bottom edge + handle bar |

---

### 2.17 Segmented Toggle

| Property | Value |
|---|---|
| Tab width | 160px each |
| Height | 60px |
| Radius | 30px |
| Active pill | `#FFF`, radius 30, slides |
| Inactive hover | circle reveals behind icon, label bolds + shifts +10px |

---

### 2.18 Tile Archived State

| Element | Active | Archived |
|---|---|---|
| Status text | "Active" (green) | "Archived" (`#FF9500`) |
| Status dot | green | orange |
| Content opacity | 1 | 0.4 |
| Favorite | allowed | auto-cleared (mutual exclusion) |
| Dropdown height | 270px | 170px |
| Archive label | "Archive" (black) | "Unarchive" (orange) |

---

### 2.19 Global Search

| Property | Value |
|---|---|
| Overlay | `rgba(255,255,255,0.33)` + `blur(10px)` |
| Input | Inter 400 20/24, border-bottom `rgba(0,0,0,0.15)` |
| Placeholder | "Search PlanAfter", opacity 0.5, weight 400 |
| Row | padding 6 14 6 20, radius 16, hover `rgba(0,0,0,0.04)` |
| Match highlight | `font-weight: 700` (no bg color) |
| Groups | People → Pets → Network → Assets → Liabilities → Entries → Documents → Tasks → Pages |
| Record icons | Two-circle avatar 60/45 |
| Entry icons | Thin-bordered single circle 60px |

---

### 2.20 Mobile Source Picker

Glass card on frosted backdrop. Two halves: "Take Photo" | "Choose from Library", split by "Or" divider (vertical lines + text). Cancel = bordered pill. Each half has hover: white circle reveals + label shifts +10px.

---

### 2.21 File Preview Modal

Full-screen modal. Glass sidebar 300px (collapsed 80px) + dark viewer. Sidebar: avatar → file card → Location in Platform (breadcrumb) → Entry context. Click any icon in collapsed mode to expand.

---

## 3. Icon Registry

### Entry icons (per category)

| Category | Icon file | Size |
|---|---|---|
| Identity / Vital / Relationship Documents | `document.png` | 16×20 |
| Blood Type | `drop.svg` | 16×20 |
| Allergies | `shield-allergy.png` | 18×20 |
| Medical Conditions | `pill.png` | 20×20 |
| Medical Devices | `activity.png` | 20×20 |
| Education | `education.png` | 20×20 |
| Employment | `goal.png` | 20×20 |
| Memberships | `crown.png` | 24×20 |
| Beliefs | `heart.png` | 20×18 |
| Hobbies | `star.png` | 20×20 |
| Interests | `puzzle.png` | 20×20 |

### Action bar icons (SVG, stacked layers)

| Icon | Default | Hover | Active |
|---|---|---|---|
| Star (Favorite) | `star.svg` (stroke #fff 0.5) | `star-hover.svg` (stroke #fff 1) | `star-active.svg` (red) |
| Share | `share.svg` | `share-hover.svg` | — |
| Archive | `archive-bar.svg` | `archive-bar-hover.svg` | `archive-bar-active.svg` (orange) |
| Trash (Delete) | `trash.svg` | `trash-hover.svg` | — |
| Add Family | `user-plus.svg` | `user-plus-hover.svg` | — |

### File type icons (27×30, SVG)

PDF · DOCX · XLSX · JPG · PNG · GIF · MP3 · WAV · MP4 · MOV · RTF · TXT

---

## 4. Plan Strip (Subscription)

| Plan | Gradient |
|---|---|
| Individual | `linear-gradient(270deg, #61C553 0%, #31632A 100%)` |
| Family | `linear-gradient(270deg, #FF9500 0%, #804B00 100%)` |
| Premium | `linear-gradient(270deg, #FF2C55 0%, #80162B 100%)` |
| Sponsored | `linear-gradient(270deg, #007AFF 0%, #003E82 100%)` |

Size: 300×24, inner shadow `inset 0 0 6px #00000029`, name 600 14/17 #FFF, "Upgrade" 400 12/15 #FFF.

---

## 5. Print Document Patterns

- **Content Page Template:** Logo pill → "My Profile" → avatar → name pad → LEFT column (title 600 36/44 + description 400 16/24) → RIGHT column (entries) → footer
- **Entry Card:** 6-element unit, Y+140 vertical spacing, status-colored circle + glyph + title + sub + date
- **Family Member Card:** 600×120 pill, avatar 80/60, life dot, name 600 20/24, role 400 12/15
- **Contact Card:** 400×100, radius 50, role badge top-right
- **Breadcrumb:** L1 8×8 circle + L2 4×4 circles (always `border-radius: 50%`)
- **Allergy Bar:** pill ×30px, severity color, inner glow, width reflects severity
- **Labeled Frame:** transparent pad, 1px border `#00000029`, radius 20, caption below

---

*Document generated from XD prototypes + live HTML prototype. Awaiting approval.*
