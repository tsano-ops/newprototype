# PlanAfter — Design System (extracted from the approved desktop prototype)

> Single source of truth for building **new components and new pages** so everything
> shares the same fonts, spacings, colors, radii, shadows, glass and motion.
> Every value here is taken **verbatim from `html-prototype/_shared.css` + `index.html`**
> (the approved desktop build). Line numbers are given so you can verify.
> **Rule: never invent a new size, font, spacing, color, radius or shadow — pick from below.**

---

## 0. The two fonts

| Family | Role | Where |
|---|---|---|
| **Source Serif 4** (`serif`) | Display / headings / identity names / avatar monograms **only** | greeting H1, identity name, avatar initials |
| **Inter** (`sans-serif`) | Everything else — titles, body, labels, values, buttons | all UI |

`body { font-family:'Inter',sans-serif; font-size:16px }`. Source Serif 4 appears on **only** `.greeting-text`, `.identity-name` + monograms.
**Weights used:** `400` (body/labels) · `500` (Serif headings only) · `600` (titles, names, buttons, active) · `700` (featured title + numeric values). No 300/800/900.

---

## 1. Typography scale

Pick the tier by role. Values are exact (`weight size/line-height`, color, letter-spacing).

| Tier | Token | Font | weight · size/line | color | l-spacing | example |
|---|---|---|---|---|---|---|
| **Display / H1** | Page greeting | Source Serif 4 | **500 · 24/33** | #000 | 0 | `.greeting-text` |
| Display | Identity name | Source Serif 4 | 500 · 20/28 | #000 | 0 | `.identity-name` |
| **H2 / card title** | Card / panel title | Inter | **600 · 20/24** | #000 (`#FFF` on dark) | 0 | `.card-title`, `.ai-title`, `.documents-tab-title` |
| **H3 / section** | Section / progress title, nav group | Inter | **600 · 16/24** (nav) or 16/20 | #000 | 0 | `.progress-title` (16/20), `.nav-label` (16/24) |
| Featured | Featured article title | Inter | 700 · 18/23 | #FFF | -0.01em | `.featured-article-title` |
| **Body** | Default body / descriptions | Inter | **400 · 14/17** | #000 (`0.5` if secondary) | 0 | `.documents-tab-subtitle`, `.mod-label`, `.cat-label` |
| **Value** | Typed input value / number | Inter | **600 · 16/20** | #000 | 0 | `.ee-input-value`, `.cat-percent`, `.progress-meta-value` (700) |
| **Label** | Field / input label | Inter | **400 · 12/15** | rgba(0,0,0,**0.5**) | 0 | `.ei-field-label`, `.ee-input-label` |
| Button label | Primary/Save button | Inter | 400 · 16/24 | #000 / #FFF | 0 | `.pa-btn-label` |
| Button label (compact) | Action / add-contact | Inter | 600 · 14/17 | #000 | 0 | `.action-label`, `.add-label` |
| Dropdown row | Menu item | Inter | 400 · 12/15 | #000 | 0 | `.dd-row-label` |
| **Meta** | Role / secondary | Inter | 400 · 12/15 | #000 @ 1 (role) | 0 | `.person-role`, `.articles-sub` (0.5), `.ai-subtitle` (0.5) |
| **Caption** | Timestamp / eyebrow | Inter | 400 · 10/12 | rgba(0,0,0,**0.5**) | 0 | `.person-updated`, `.article-cat` (+`uppercase`) |
| Micro | Unit / smallest | Inter | 400–700 · 11 | #000 @ 0.6 | 0 | `.progress-meta-label` (0.6), `.featured-article-meta` |

**Letter-spacing is `0`** everywhere except `.featured-article-title` (`-0.01em`) and avatar monograms (`0.05em`).
**Color = `#000` + an opacity step** (below) — there are no separate grey tokens.

---

## 2. Spacing system

### The scale
`40 · 30 · 20 · 16 · 14 · 12 · 10 · 8 · 6 · 4 · 2` — built on halve/double families (40→20→10, 16→8→4). `30` is the dedicated edge/frame constant. Odd values (15, 14, 12, 6, 5) appear **only** for fine type spacing.

### The logic (memorize this)
| px | Meaning | Used for |
|---|---|---|
| **40** | **Macro rhythm** | gap between stacked dashboard cards, gap between the 3 page columns (`.dashboard-content`, `.page-transition`, `.scroll-inner` `gap:40`). → **30 on mobile.** |
| **30** | **Frame unit** (edge constant) | card inner padding `30 30 0 30`, min side **air** when narrow, right-edge→button gap, active-tab pill side padding, section-header bottom (docs) |
| **20** | **Component unit** | standalone card padding, gap between tabs, **twin-card horizontal gap**, space **above** a section header |
| **16 / 14** | Sub-component | mid-density padding/gaps |
| **10** | **Primary tight gap** | icon→label rows, **tabs→first card = 10**, space **below** a section header |
| **8** | Secondary tight gap | denser rows, mobile entry/doc rows |
| **6 / 4 / 2** | Micro | label→value (`margin-top:4` is the #1 margin), hairline type nudges |

### Canonical patterns
- **Card inner padding:** `padding: 30px 30px 0 30px` (top/left/right = 30, **bottom = 0** — the footer/content supplies the bottom). Set inline per card; `.dashboard-card` base carries none.
- **Card↔card vertical gap:** `40` desktop / `30` mobile. Twin (side-by-side) gap: `20`.
- **Side air (responsive 600–959):** column stays **600px centered**, `≥30px` air both sides, background shows — **never stretched**.
- **Analytics tool spacings (≤767, MANDATORY — ALL tools `.vault-header`) ⭐:** full-bleed **width 393** (left 0), **20** below the directory card, inner **padding 30**, **20** between tab labels, **30** tabs→value, **value → bar = `15`** (`.vault-headline` margin-bottom — canonical, DESKTOP + mobile, ALL tools, NOT 30/22/16), **30** bar→**bullets** (advisory, Net Worth tab) but **20** bar→**breakdown** (the `.vault-cats` category list, Assets/Liabilities tabs), **40** from the tool to the next section heading (e.g. "Add, Organize & Manage"). The 3 advisory bullets **wrap to 2 lines each** on mobile (not 1 line like desktop). Violetka 2026-06-01: "запомни отстоянията както задължителни… за всички тулове". Desktop untouched (mobile-gated CSS + reflow).
- **Category page lower-section spacing (≤767, EVERY My Plan page) ⭐:** section heading (`.aa-pane-title`, e.g. "Add, Organize & Manage") → **25** → first sub-dir mini-card; sub-dir mini-cards (`.aa-mini-tile`, 300px) **STACK** (`.aa-mini-tiles` flex-column, centered) **20** apart; last mini-card → **40** → "Tasks & Reminders" twin; twin **Tasks → 20 → Recent Activity** (`.twin-cards` gap 20). Violetka 2026-06-01. Desktop untouched.
- **Mobile top spacing (≤767, EVERY page) ⭐:** logo-pill bottom `120` → **greeting `30` below** → **first card `20` below greeting**. Implemented globally: `@media ≤767 .scroll-inner { padding-top:150 }` (greeting top = 150) + `.greeting-zone { margin:0 auto 20 auto }`. The `30`/`20` are the canonical header→greeting / greeting→first-card gaps on mobile, identical across all pages. (Violetka 2026-06-01.)
- **Tabs:** pill height `50`, `border-radius:30`, `20` between tab labels, **`10` below the pill** to the first card.
- **Section header:** `20` above title / `10` below (`.lsc-edit-section-header`); docs header uses `30` below.
- **Card gradient overlay height** ≈ ½ the card height (inline: `166` on 332-card, `192` on 393, `120` on 199, `280` on the tall card).

---

## 3. Color

### Text — `#000` + opacity ladder
`1.0` primary · **`0.6`** secondary label (`.progress-meta-label`) · **`0.5`** secondary text (captions, roles, timestamps, eyebrows, input labels) · **`0.4`** muted / **avatar-initials color** / "other people" avatar bg · `0.33` inactive & sidebar glass · `0.08` track fills / faint dividers · `0.06`–`0.16` hairline borders.
**Placeholders are NOT muted** — `#000 / opacity 1 / weight 600` (same as a real value); they fade to `0` on focus.

### 5 plan-category colors
| Category | Hex | Glow `rgba(_,0.5)` |
|---|---|---|
| Assets & Liabilities | **#BC8D53** | rgba(188,141,83,0.5) |
| Emotional Legacy | **#D75C5C** | rgba(215,92,92,0.5) |
| Body & Health | **#3E8B70** | rgba(62,139,112,0.5) |
| Goals & Aspirations | **#826B96** | rgba(130,107,150,0.5) |
| Will & Legal Actions | **#B62818** | rgba(182,40,24,0.5) |

(`#657EEA` = **Post-Loss Support** directory color — *not* a plan category.)

### Status / semantic
| Hex | Name | Used for |
|---|---|---|
| **#61C553** | Success / alive / verified green | alive life-dot, verified badge, info-priority bar, strong strength, green plan bars |
| **#FF2C55** | Error / destructive red | deceased dot, delete, high-priority bar, weak strength, severity |
| **#FF9500** | Warning / archived orange | archived status+dot, medium-priority bar, pending, medium strength |
| **#657EEA** | Info blue | low-priority bar, URL text, beneficiary pill |
| **#667EEA** | AI accent (distinct twin of 657EEA) | AI badges/palette |
| **#FF0000** | Pure-red alert | notification dot, "In Memory" badge, unverified |
| **#020B66** | AI navy | AI Assistant panel bg **only** (don't use elsewhere) |

Filled-bar gradients: green `#61C553→#31632A`, orange `#FF9500→#804B00`, red `#FF2C55→#80162B`.

### Plan / Account-State colours (the sidebar/record plan-strip) — LOCKED v21.44
Every account state has ONE colour that drives its strip gradient (`--ps-base 0% → --ps-dark 100%`, hover flattens to base). Green = self Individual, orange = self Family, blue = someone-else-covers-you, lilac = gifted, navy = free/conversion. Statuses stay sacred (green verified / red alert regardless of plan colour).
| State | Base | Dark end | Where |
|---|---|---|---|
| Individual · Essential | **#61C553** | #31632A | self-paid individual |
| Individual · Premium | **#4E9E42** | #2C561F | self-paid individual premium |
| Family · Essential | **#FF9500** | #CC7700 | self-paid family (payer) |
| Family · Premium | **#CC7700** | #804B00 | self-paid family premium |
| Covered · Essential | **#007AFF** | #003D80 | company/person covers your seat |
| Covered · Premium | **#0062CC** | #003D80 | covered premium |
| Gifted | **#826B96** | #4A3D57 | someone gifts you a plan (time-boxed) |
| Grace / Payment-failed | **#FF2C55 → #80162B** | (alert darkening) | payment failed — urgent |
| Free / Become-a-PlanOwner | **#020B66 → #010533** | + **#FF9500** CTA pill | conversion, brand navy |
Coloured status circles (Account Health dots, utility buttons) use the SAME base at **18% alpha fill** (`COLOR + '2E'`), utility-btn frame (no border, drop-shadow `0 10px 20px @0.08`, blur 10), mandatory XD gradient ring (inline SVG), solid-colour glyph. Full spec: `DESIGN_SYSTEM_LIVE.md` v21.67-69.

### Border-radius
**30** cards · **25** dropdown pads · **20** medium pads (`.progress-overview`) · 18/16 inner pads/badges · 15 pills/severity · 14/12 inputs/chips · 100 full-pill buttons · **4** bars · 2/3 hairline · **50%** all circles/avatars/dots.

### Shadows (verbatim)
| Token | Use |
|---|---|
| **`0px 10px 30px #00000029`** | **Glass card** + two-circle avatar pad (canonical `--card-shadow`) |
| **`0px 10px 20px #00000014`** | **Dropdown** pads (`.doc-dropdown`) |
| `0 10px 20px rgba(0,0,0,0.08)` | `.progress-overview` |
| `inset 0px 1px 0px #FFFFFF47, 0px 0px 6px [color]80` | **Glow bar** fill (inner white ≈28% highlight + 6px colored glow @50%) |

### Glass (glassmorphism) — 3 alpha tiers, blur always `10px`, border always `1px solid #FFFFFF`
| Surface | background | radius | shadow |
|---|---|---|---|
| `.sidebar-surface` (nav/frosted) | **rgba(255,255,255,0.33)** | — | — |
| **`.dashboard-card`** | **rgba(255,255,255,0.45)** | 30 | `0px 10px 30px #00000029` |
| **`.doc-dropdown`** | **rgba(255,255,255,0.5)** | 25 | `0px 10px 20px #00000014` |

Gradient overlay (top corners only, `border-radius:30px 30px 0 0`): `linear-gradient(180deg,#FFFFFF 0%,rgba(255,255,255,0) 100%)`.

---

## 4. Components (anatomy · specs · states)

**Motion vocabulary:** dropdown open `0.18s` · hover micro-motions `0.2s ease-out` · nav `0.1s ease-out` · dots/placeholder `0.15s` · glass-circle solidify `0.3s ease-out` · progress fill `0.3s–1s`. **All ≥0.2s ease-out** (ignore XD "0s" exports).

### 4.1 Glass card `.dashboard-card`
`border-radius:30; background:rgba(255,255,255,0.45); backdrop-filter:blur(10px); box-shadow:0px 10px 30px #00000029; border:1px solid #FFFFFF; display:flex; flex-direction:column; overflow:hidden`. Size + `padding:30 30 0 30` inline.
- `.card-gradient` overlay (top, white→transparent, radius 30 30 0 0, z-index 0).
- `.card-content` (z-index 10, flex column, height 100%).
- `.card-title` (Inter 600 20/24, `margin-bottom:15`).

### 4.2 Two-circle avatar (canonical) — `.person-avatar-wrap`
Outer glass circle (`::before` = `rgba(255,255,255,0.33)` + `box-shadow:0px 10px 30px #00000029` + `blur(10px)`) → inner photo/initials centered → life-dot **8×8** `#61C553`.
- **⭐ LOCKED RULE (2026-06-01) — inner = 75% of outer, EVERYWHERE, at every size.** One proportion, universal — search rows, compact lists, hero, summary cards, print, record headers. Always predictable. Reference sizes (outer → inner): **40→30 · 44→33 · 50→38 · 60→45 · 80→60 · 100→75 · 180→135**. Initials sized ≈40% of inner (e.g. 45→18/24, 60→24/33, 135→54/72).
- *Migration (not yet done):* several legacy avatars don't follow 75% yet — small tier `.person-avatar-wrap` 60/**40**, profile hero 180/**100** (55%), print avatars. Bring each to the 75% rule when its page is revisited (re-check life-dot offset + photo crop per context). Search is already correct (60/45).
- **🔁 STANDING PROTOCOL (Violetka 2026-06-01):** on **any** page we open, the **first** thing to do is review the avatars — structure (two-circle), the 75% rule, and Plan Owner sync — fix them, *then* start the page's actual task.
- Initials: `'Source Serif 4' 600; color:rgba(0,0,0,0.4); letter-spacing:0.05em`, size ≈40% of inner diameter.
- **No-photo initials must be absolute-centered** (`top/left:50%; translate(-50%,-50%)`) so a leftover crop-wrapper can't push them.
- *Editable variant `.ei-avatar-circle` (80→60→40)*: glass `opacity:0.33→1` on hover, inner fades, `+` plus appears, dot hides (`0.3s`/`0.2s`). Clear-btn `22×22 #FF2C55, 1.5px #FFF border`.

### 4.3 Arrow button (Save / Add) — `.ei-save-btn-wrap` (desktop) / `.pa-btn` (mobile)
Anatomy `[label] — [dash] — (circle ▸ arrow)`. Wrap `126×60`, pill radius `30`.
- Default: pill transparent, dash `10×1.5 #000` @left:46, circle `60×60` `1px solid #000`, arrow `9×16`.
- **Hover/active/touch:** pill `left:-30; width:156` (±30) + `#FFFFFF` + `box-shadow:0 4px 24px rgba(0,0,0,0.10)`; dash `10→30`; circle border→transparent; arrow `translateX(-5px)`. All `0.2s ease-out`.
- Variants `--save` (dark on light) / `--upgrade` (light on colored).

### 4.4 Action button `.action-btn` (Quick Actions)
`100×100; border-radius:15; background:#FFFFFF00; border:1px solid #FFFFFF; flex column; gap:8`. Icon `rgba(0,0,0,0.4)`, label `600 14/17`.
- Hover: `background:#FFFFFF`, icon→`#000`. Active (mobile): `scale(0.95)`. `0.2s`.

### 4.5 "+ Add X" inline button (universal)
60×60 **invisible→white circle on hover** + 20×20 plus icon + label that **shifts +10px**.
- List-row `.add-contact-pad`: circle `::before` `transparent→#FFFFFF`, plus `opacity 0.4→1`, label `translateX(10px)`. `0.2s ease-out`.
- Centered `.add-entry-btn`: outer `rgba(255,255,255,0.33)`→hover `0.5 + scale(1.05)`, inner `40→60`, plus `0.16→1`; active `0.65 + scale(0.97)`. Dashed wings `150×1.5 dashed rgba(0,0,0,0.16)`. Label `600 16/24`.

### 4.6 Input + label
- Underline field (`.ei-field-input-wrap`): `min-height:60; padding:25 20 15 20; border-bottom:1px solid rgba(0,0,0,0.33)` → hover/focus `#000` → error `#FF0000`. Label `400 12/15 rgba(0,0,0,0.5)`; required `*` `#FF0000`.
- Records value `input.ee-input-value`: `600 16/20 #000; border:none; background:transparent`. Error border `#FF2C55`.
- **Universal placeholder:** `#000 / opacity 1 / weight 600`, fades to 0 on focus.
- **Border law:** every XD `2px` input/icon border is rendered **`1.5px`**.

### 4.7 Nav item `.nav-item`
`300×50; background:transparent`. `.circle-bg` 50×50 white `opacity:0` @left:15 · `.active-bar` 3×40 `#000` radius `0 3px 3px 0` `opacity:0` · `.nav-icon` 20 @left:30 · `.nav-label` `600 16/24` @left:70 · `.nav-chevron` 8×4 @ (272,18).
- Hover: circle `0.5`, bar `1`, label `left:75`. Active: circle `1`, bar `0`, chevron asset-swap. All `0.1s ease-out`.

### 4.8 Canonical dropdown `.doc-dropdown` + `.dd-row`  ⭐ use for ALL menus
**7 locked values:** `position:fixed; background:rgba(255,255,255,0.5); border:1px solid #FFFFFF; border-radius:25px; box-shadow:0px 10px 20px #00000014; backdrop-filter:blur(10px); padding:10px 0`. **Must be appended to `<body>`** (else the blur sees the parent's already-frosted output and degrades).
- Open: closed `opacity:0; scale(0.96) translateY(-4px)` → `.open` `opacity:1; scale(1)`. `0.18s ease-out`.
- `.dd-row` `height:50; justify-content:flex-end` (icon right, label left). Label `400 12/15`, `margin-right:5→15` on hover (text pulls 10px left). Icon `50×50` with `::before` white circle `opacity:0→1`. Both move together.
- This is what the **mobile photo menu** and every ⋯ menu use.

### 4.9 Dots menu `.dots-menu` / `.doc-menu`
13×3 dots (three 3×3 `#000` circles). `.dots-menu`: hit `50×50` (or 44 hit zone), opacity `0.3→0.6` hover. `.doc-menu`: dots `0.3→1` on `:hover`/`.open`.

### 4.10 Drop-arrow chevron (8×4 PNG, asset-swap — never CSS rotate)
Two stacked `<img>`: `drop-arrow.png` (default) + `drop-arrow-active.png` (open), crossfade `opacity 0.1s`. Used on nav groups, accordions, DOB dropdowns. **The rotation is baked into the active asset.**

### 4.11 Glow / progress bar
Track `height:4; border-radius:4; background:rgba(0,0,0,0.08)` (or white per context). Fill `border-radius:4` + `box-shadow:inset 0px 1px 0px #FFFFFF47, 0px 0px 6px [color]80` (inner white ≈28% + 6px colored glow @50%). Fill width transitions `0.3s–1s`. Strength colors: weak `#FF2C55` / medium `#FF9500` / strong `#61C553`. Applies to: password strength, plan/category progress, net-worth segments — everywhere.

### 4.12 Global Search — `.search-overlay` (XD "Global Search")  ⭐ live results
Full-screen overlay triggered by the header magnifier (desktop) or the mobile Search nav row (above "Me, Family & Network"). NOT a Cmd-K modal.
- **Overlay `.search-overlay`:** `position:fixed; inset:0; background:rgba(255,255,255,0.33); backdrop-filter:blur(10px); opacity 0→1 0.3s`. Desktop `z-index:9998`; **mobile `z-index:9000`** so the header (`9999`, hamburger morphs ✕ to close) and AI orb (`9500` while `body.search-open`) stay on top.
- **Pad `.search-pad`:** decorative top band `#F8F8F8`. **Content-driven on BOTH desktop and mobile** (`paUpdateSearchPad` sets height to `bodyTop + body.offsetHeight + 30`) so it ends exactly **30px below the last visible row** — recent searches or results — no fixed height, no spill. Results cap at `max-height:420` desktop / `calc(100vh-340px)` mobile and scroll inside; the pad frames that window. Recomputed on every render + on resize.
- **No close button** — removed 2026-06-01. Close via click-outside / Esc (desktop) or the header hamburger→✕ (mobile). `.search-close-btn` is `display:none`.
- **Body `.search-body`:** `top:120; width:620` centered desktop (XD left:650) → mobile **`left:20; width:calc(100%-40px); top:160`** (XD: "Search" label top 160, content text left 40 = body 20 + 20px inset). Mobile input box 60 tall (XD 195→255), placeholder lands at +18 (213); the AI orb (z 9500, particle video + text-shadowed "AI") stays vivid above the overlay.
- **Canonical 20px text inset:** label / input value / placeholder / every result + recent row sits **20px inward** from the input-box left edge; underline still spans full width.
- **Label `.search-label`** + **`.search-group-label`** + **`.last-searches-label`:** Inter `400 12/15 #000 @0.5`, `padding-left:20`.
- **Input `.search-input`:** Inter `400 20/24 #000`, `border-bottom:1px solid rgba(0,0,0,0.15)`, `padding:8px 50px 12px 20px`. Placeholder "Search PlanAfter" = `rgba(0,0,0,0.5) 400` (overrides the universal 600/opacity-1 placeholder rule). Clear button = canonical **`cancel.svg`** (circle+X, stroke 1.5), `20×20`, no pill — shows only when input non-empty.
- **Empty state `.last-searches` (recent):** "Last Searches" + rows `400 16/20`, 30px pitch. First-run shows XD's 3 example terms; after use, real saved history (localStorage `planafter:recentSearches:v1`, max 5) renders as `.recent-row` = clock icon + term + a hover-reveal ✕ remove button.
- **Typing state `.search-results`:** debounced `110ms`, grouped to mirror the platform's record model: **People → Pets → Network → Assets → Liabilities → Entries → Documents → Tasks → Pages** (max 5 each). Person records split by their `categories` field — `People` (family + unclassified), `Pets` (has `pet`), `Network` (has `network`). Financial records from `window.paFinancialStore` seed (mirrors the assets.html tiles) → `Assets`/`Liabilities`, icon = a 60 circle bordered in the record's category colour + finance glyph. Entries from `window.entriesStore` (subtitle = `subcategory · section`, e.g. "Passport · Essential Info"); Documents are each entry's `files[]`; Tasks from `window.TASK_SUGGESTIONS_POOL`; Pages = static index. Scoring: exact `100` / title-prefix `60` / word-prefix `40` / substring `25` / keyword `10`.
  - *Not yet indexable (no store):* **Goals, Memories/Legacy** — reachable via Pages shortcuts; add as groups once their stores exist (mirror the entry pattern). `paFinancialStore` is a temporary seed — once assets.html renders from a real store, point both at it (single source).
  - **Entries vs Documents are deliberately split:** an *Entry* is the record container (e.g. "US Passport - Sarah Johnson") — clicking navigates to/opens the whole entry; its icon is the status-coloured `.entry-icon` with the **canonical per-subcategory glyph** via `window.paPickEntryIcon(entry)` (passport/ID→`document.png`, allergies→`shield-allergy.png`, medical→`pill.png`, education→`education.png`, employment→`goal.png`, membership→`crown.png`, beliefs→`heart.png`, etc.) + status border (`both`→green, `digital`→blue, `location`→orange from `hasFile`/`hasLocation`). A *Document* is an individual file **inside** an entry (e.g. `us_passport_sarah_johnson.pdf`) — clicking opens **just that file in preview/read mode** via `paBuildFilePreviewModal(entry, file)` (no navigation); its icon is the **file-type badge** mirroring `PA_FILE_ICONS` (PDF/DOCX/XLSX/JPG/PNG/GIF/MOV/MP4/MP3/WAV/RTF/TXT → matching `*.png`; misc/unknown → `document.png`). Result actions are stored in `paSearchResultsFlat` as `{href}` or `{file:{entryId,fileIdx}}`.
  - **Scope chips `.search-scopes`** — ⚠️ **DISABLED for now** (Violetka 2026-06-01 — "тези филтри не ми допадат"). Code retained: re-enable by restoring `paSearchScope='all'; paBuildSearchScopes();` in `openSearch` and the scope filter in `paDoSearch`. When on, they inject below the input: `All of PlanAfter · People · Pets · Network · Assets · Liabilities · Entries · Documents · Tasks · Pages`; pill = `400 13/16 Inter`, `rgba(0,0,0,0.05)` bg, radius 16, active = `#000` fill/white/600. *(Design needs XD confirmation before re-enabling.)*
  - **Row `.search-row`:** `padding:6 14 6 20; border-radius:16; gap:14`. Hover/active `background:rgba(0,0,0,0.04)` + chevron `.search-row-arrow` fades in `0.35`. Title `400 16/20 #000` with `<mark>` match = `font-weight:700` (no highlight bg). Sub `400 12/15 @0.5`.
  - **Row icons are the canonical record icons, not generic circles:** *People/Pets/Network* → two-circle avatar (`.search-av`: glass outer **60** `::before` rgba(255,255,255,0.33)+shadow+blur → inner **45** `.search-av-inner` rgba(0,0,0,0.08), photo or Source-Serif-4 **600 18/24** initials). Search uses the canonical **60/45** small tier (inner = 75% of outer). *Entries* → `.search-docicon` = white 60 circle + **status-colour border** (`both`→green #61C553, `digital`→blue #667EEA, `location`→orange #FF9500; from `hasFile`/`hasLocation`) + per-subcategory glyph (`paPickEntryIcon`). *Documents (files)* → `.search-docicon.file` + file-type badge. *Pages/tasks* → `.search-docicon.neutral` (grey border) + type SVG.
  - **⭐ RULE — Record icons are ONE visual family (the two-circle avatar).** Every *record* (People, Pets, Network, **Assets, Liabilities**) uses the **two-circle avatar** (glass outer 60 frame + inner **45** circle — the 60/45 small tier, inner = 75% of outer) — so they read as siblings. The inner circle differs by record kind:
    - *People / Pets / Network* → inner = photo, or Source-Serif-4 600 initials on `rgba(0,0,0,0.08)`.
    - *Assets / Liabilities* → inner = a small circle **filled with the subcategory colour**, holding ONE **white** category glyph: **`stack.svg`** for every Asset (**18×20**), **`banknotes.svg`** for every Liability (**20×18**), both **1px** stroke (the glyph does *not* change per subcategory — only the colour does). The coloured circle is **glassy + soft**, not flat: top white sheen `linear-gradient(180deg, rgba(255,255,255,0.38)→0.06)`, inner highlight `inset 0 1px 1px rgba(255,255,255,0.6)`, soft drop shadow `0 4px 10px rgba(0,0,0,0.14)`; the white glyph gets `drop-shadow(0 1px 1px rgba(0,0,0,0.18))`. Subcategory colours from the canonical palette (`.aa-sec data-color` → `PA_FINANCIAL_COLORS`): Financial Accounts/Bank `#AF52DE` · Crypto `#6366F1` · Real Estate `#3B82F6` · Vehicles `#22C55E` · Digital & Online `#FBBF24` · Personal Property `#F97316` · Business `#EF4444` · Intellectual Property `#DC2626` · Debts & Loans `#DC2626` · Bills `#F97316` · Legal & Tax `#FBBF24` · Other `#9CA3AF`.
  - **Entries are DELIBERATELY different from records** — a **thin-bordered** single circle (`.entry-icon`/`.search-docicon`), glyph varies *per subcategory* (`paPickEntryIcon`), border colour = **status** (`both`→green, `digital`→blue, `location`→orange). So: *records* = two-circle avatar (colour = whose / what subcategory); *entries* = thin circle (colour = file/location status). Apply the record rule wherever an asset/liability shows — tiles, record header, search, print.
  - **Keyboard:** ↑/↓ move active row (auto-scroll into view), Enter opens, Esc closes. First row auto-active.
  - **No match:** `.search-empty` "No results for "…"".
  - Scroll: `max-height:230` with canonical glass scrollbar (4px thumb `rgba(0,0,0,0.2)`, no rail).
- **Engine (`_shared.js`):** `openSearch/closeSearch`, `onSearchInput`→`paSearchDebounced`→`paDoSearch`, `paRunSearch` (recent/suggestion click), `paSearchGo` (navigate + save recent), `paRenderRecentSearches`/`paRemoveRecentSearch`. Add new searchable surfaces by extending the index builders.

> ### ⏳ DEFERRED — Search polish (revisit after all pages are built)
> Search is functionally complete and paused at a good stopping point (2026-06-01). Return to these once the pages/stores they depend on exist:
> 1. **Goals** + **Memories/Legacy** groups & scope chips — blocked on those getting a real JS store (currently Pages shortcuts only). Mirror the entry pattern.
> 2. **Assets/Liabilities single source** — `window.paFinancialStore` is a temporary seed in `_shared.js` mirroring the hardcoded `assets.html` tiles. Once `assets.html` renders from a real store, point both at it and delete the seed (no drift).
> 3. **Filters = Google-Drive-style dropdowns, NOT chips** (decided 2026-06-01, Violetka). Replace the removed chip row with a compact filter bar reusing the canonical `.doc-dropdown`:
>    - **Type ▾** — multi-select (checkboxes): People · Pets · Network · Assets · Liabilities · Entries · Documents (= the old scope, but a dropdown).
>    - **Owner ▾** — filter by whose record/entry (`ownerId` → Sarah / John / Emma …).
>    - **Modified ▾** — by `dateUpdated`: Today · Last 7 days · Last 30 days · This year.
>    Combine all three (AND). Build with the locked `.doc-dropdown` pad + `.dd-row` rows — no new component. (The chip code in `_shared.js` can be deleted once this lands.)
> 4. **Record-/subsection-level scope** — covered by the Owner ▾ (and a future "This section" option in Type ▾) so you can search inside one person/section.
> 5. **Tasks group** — verify the Tasks pool loads on every page (empty on `index.html`).
> 6. **Avatar 75% migration** — canonical rule (locked 2026-06-01): **inner = 75% of outer, everywhere & every size** (40/30 · 60/45 · 80/60 · 100/75 · 180/135). Search already correct (60/45). Migrate the rest when their page is revisited: person-pad 60/**40**, profile hero 180/**100** (→135), print avatars — re-check life-dot offset + photo crop per context.

### 4.13 Mobile photo: source picker + crop — **in our glass style** (built 2026-06-01)
The whole mobile photo flow uses our glassmorphic language (frosted backdrop `rgba(255,255,255,0.33)`+blur + canonical `.dashboard-card` glass), NOT a generic dark iOS sheet.
- **⭐ Source picker `.pa-srcpick-*` — THE canonical mobile "add" picker (locked 2026-06-01, "запомни го, навсякъде ще го ползвам").** `paShowPhotoSource(title, libLabel, onPick)`: a glass card (`.dashboard-card` values) on a frosted backdrop, holding a pad built in the **canonical Drag-and-Drop Frame style** (`.pa-srcpick-zone`: 1px **dashed** `rgba(0,0,0,0.16)`, radius 20, white 50%) — two halves **Take Photo (camera)** | **Choose from Library / Choose File** split by the **"Or" divider** (vertical 1px@0.16 lines above/below + "Or" `400 12/15 @0.5` capitalize) — + a **Cancel = the bordered pill `.unsaved-dont-save`** (same as the crop card, centred). Icons are the canonical family (camera = the avatar edit-badge camera, stroke #000 1.5; image = rounded-rect photo glyph). **Each half has the canonical Hover-Tap-Hold micro-motion** (from the entries' upload zone): on hover (desktop) / `:active` tap (mobile) a **white circle reveals behind the icon** + the **label shifts +10px right**, `0.2s ease-out`. `onPick('camera'|'library')`. Use it **everywhere** a mobile upload/add-source choice is needed; only the **title + right label change** per context:
    - Avatar photo → `paMobilePhotoSource()` = `('Add Photo', 'Choose from Library', paPickPhotoFile)`.
    - AI attach → `paAiAttachSource(inputId)` = `('Attach', 'Choose File', …)`.
    - **Drag-and-Drop frame** (any `.kyc-upload-zone`, mobile) → a capture-phase interceptor on `.kyc-upload-hitzone--upload` opens `('Add Document', 'Choose File', …)` and routes the choice to that zone's `.kyc-file-input` (camera sets `accept=image/* capture=environment`).
    Camera branch = `<input type=file accept=image/* capture>`; library branch = no `capture` (native picker shows Files + Photos).
- **AI attach camera:** a capture-phase `.ai-attach` click interceptor (mobile only, `innerWidth≤767`) shows the same picker (`paAiAttachSource`) and routes to the AI's existing file input (sets `capture=environment` for the camera branch). Desktop keeps the direct open.
- **Crop `.pa-crop-overlay` / `.pa-crop-card`** (`paMobileOpenCrop`): opens automatically after a mobile upload and from the photo ⋯ menu row **"Move & Scale"**. Glass card: title `Move & Scale` (Inter 600 18/24) → circular **240×240** `.pa-crop-window` (`object-fit:cover`, soft shadow) → hint → zoom slider (`.pa-crop-slider`, 4px `rgba(0,0,0,0.08)` track + white glass thumb, 100–300) → footer (`.pa-crop-actions`, space-between): **Cancel** = bordered pill `.unsaved-dont-save` (140×60, border 1px rgba(0,0,0,0.16), radius 30, hover→white) + **Save** = the canonical **Btn Submit** `.ei-save-btn-wrap` (XD: 126×60, label 16/24 #000, **OUTLINE circle 60×60** 1px #000 transparent — NOT filled, dash 46/10, arrow 9×16). The crop forces the full canonical 126×60 / circle 60×60, overriding the tight mobile shrink (94×35) so both footer buttons share the 60px height.
- **Same crop model as desktop reposition** (interchangeable values): one-finger **drag → `objectPosition`** (px→% of window, inverted, clamp 0–100), two-finger **pinch → `transform:scale`** (1–3), slider → scale. On open, scale ≤1 bumps to 1.2 for pan slack.
- **Save** writes `planOwnerCropX/Y/Scale` + `peopleStore['sj'].cropX/Y/scale` + `paAutoSave()`, then `applyPlanOwnerPhoto()` + `paSyncPersonAvatars()` → new crop shows on every avatar instantly. **Cancel** closes without saving. API: `paMobileOpenCrop()` / `paMobileCloseCrop()` / `paMobilePhotoSource()` / `paAiAttachSource(inputId)`.

### 4.14 Twin-column list card (Tasks / Activity / "View All") — `.twin-cards` ⭐ canonical, repeated everywhere
The "Today's Tasks" + "Recent Activity" pair is ONE reusable component repeated across pages (dashboard, assets, contributor…). It MUST be pixel-identical everywhere — copy it 1:1, never tweak per page (Violetka 2026-06-01: "тези са компоненти, които повтаряме на много места — да изглеждат съвсем така").
- **Shell:** `.twin-cards` = two `.dashboard-card` side by side, **`20` horizontal gap**. Each card **EXACTLY** `width:290px; height:332px; padding:30px 30px 0 30px` (**bottom = 0** — the footer fills it; height fixed 332). 290+20+290 = the **600** column. ❌ NOT `300` width, ❌ NOT `padding…30px` bottom — that was the assets/contribute bug (footer floats up, break the rounded end).
- **Inside:** `.card-gradient` (height 166 ≈ ½ card) → `.card-title` (Inter 600 20/24, mb 15) → 3 rows → `.task-footer`.
- **Task row `.task-pad`:** left priority bar (`#FF2D55` HIGH / `#FF9500` MED / `#657EEA` LOW) + `.priority-text` + `.task-dot` + `.task-label` (title) + `.task-category` (sub). Rows 2-3 get a top `.divider`.
- **Activity row `.activity-pad`:** `.act-icon-wrap` (doc/heart SVG **or** avatar `<img>`) + `.act-text` (`.act-title` + `.act-time`). Hover shows `.hover-bar` + `.hover-circle`.
- **Footer `.task-footer`** sits at the **rounded bottom edge** (card radius 30): `.footer-bg` wash + `.handle` (short black bar, the "grab" divider) + `.footer-label` ("View All Tasks" / "View All Activity", Inter 600, centred).
- **Truncation rule:** long `.act-title` / `.task-label` clip with `…` ellipsis, leaving the canonical right inset (≈20 from the card's right content edge) — e.g. "Uploaded Investment Portf…", "Completed health question…". Never wrap to a 2nd line.

### 4.15 Segmented view-toggle (List View / All Active) — `.aa-tabs-row` ⭐ category sub-pages
Reusable view switcher; **texts / icons / NUMBER of tabs vary**, the design + spacings are fixed. Container N×160 wide × **60** tall, `radius 30`, **gap 0** (tabs flush). Active **pill 160×60** (`#FFF`, radius 30) slides to the active tab. Each tab = `<img.pt-icon>` + `<span.pt-label>`: icon centred in an **invisible 60×60 hover circle** (`.pt-icon::before`, opacity **0→1** on inactive-tab hover, 0.2s); label Inter **16/20**, **400** inactive / **600** active, sitting at the circle's right edge (icon `margin-right:20`); on hover the inactive label **bolds + shifts +10px right**. The **"+" add button** is **60×60**, offset **10px right** of the toggle. The **toggle is centred under the section title**; spacings **title → 20 → toggle → 20 → cards**. Scoped to `body.page-assets-analytics .aa-tabs-row` (other `.profile-tabs` stay the canonical 50).

---

### Recent locked components (2026-07) — full anatomy in `DESIGN_SYSTEM_LIVE.md`
- **Coloured Liquid-Glass Status Circle** (v21.67-69): fill `COLOR@18%`, utility-btn frame (no border, drop-shadow `0 10 20 @0.08`, blur 10), mandatory XD gradient-ring inline SVG, solid-colour glyph, mono-until-hover, gap-only connectors. Account Health stepper + header circles.
- **Two-line list row** `.set-listrow` (v21.55): the entry-row language for plain list items — title 600 16/20 + quiet sub 400 12/15 @0.5, min-height 60, single-line ellipsis. Facts = value/label pads, NOT rows.
- **Two-line toggle** `toggle2` (v21.65): sentence-long switch labels → title + quiet sub; equal 60px rows.
- **Settings Flow Screen** (v21.53): the KYC chrome (`.kyc-flow-card`) reused as the universal full-screen multi-step flow engine — replaces popup wizards. 2FA (4 methods), Backup Codes, and future flows.
- **Field spacing scale** (v21.58-59): fields 20 (XD-locked `.ee-input-row`) · facts/groups 20 · notes 10 · column gap 50 · inset 20 · wrap→label 4 · **optical baseline-20** (input glyph baseline sits 20 above the underline, not the text box).
- **Button geometry** (v21.70-71): Save/arrow 28-top / 30-from-card-edge, Edit 11-from-edge, secondary pills 30-line, Add-circle on the field zone (100). Action rows are full-bleed and add nothing.
- **Horizontal stepper** (v21.90): steps `flex: 1 0 auto; min-width: 84px`, labels `white-space:nowrap; overflow:visible` — full words always show; row scrolls smoothly (hidden scrollbar) when labels don't fit (longer languages / narrow screens).

### Theme + i18n system (`_shared.js` → `window.PA`, v21.85-90)
- **Dark theme**: `html[data-theme]` + `planafter:theme:v1`, Auto follows the device (`prefers-color-scheme` + live listener), cross-tab. Dark glassmorphism: scene → deep navy, cards → `rgba(22,28,58,0.55)`, text → `#EAECF5` (quiet tiers keep opacity ratios).
- **i18n**: `PA.I18N` (bg/de/fr, ~300 structural strings) + `PA.translatePage()` — exact-string text-node translator, reversible (English restores), robust to JS-swapped content (re-baselines when the app rewrites a node). Regex templates for dynamic strings ("N of M steps", "% this month", dates via month-name fn-template). MutationObserver auto-translates dynamic DOM. Names/brand not translated; the `pa:i18n` event re-measures label-width-sensitive UI (arrow buttons).

## 5. Building a new page — checklist
1. **Layout:** middle column **600px**, centered, `≥30px` air; cards stack with `40` (desktop) / `30` (mobile) gap.
2. **Card:** `.dashboard-card` glass + `padding:30 30 0 30` + `.card-gradient` + `.card-title` (Inter 600 20/24, mb 15).
3. **Type:** pick a tier from §1 — never a new size/weight. Headings = Source Serif 4 only where §1 says so; everything else Inter.
4. **Color:** `#000` + an opacity step; category/status colors from §3 only.
5. **Radius/shadow/glass:** from §3 (cards 30 + `0px 10px 30px #00000029`; menus 25 + `…#00000014`).
6. **Menus:** always `.doc-dropdown` + `.dd-row`, appended to `<body>`.
7. **Buttons:** arrow button (Save/Add), action button (100×100), or "+ Add X" — from §4.
8. **Motion:** ≥0.2s ease-out; chevrons asset-swap, never rotate.

---

### Caveats to reconcile (noted, not yet unified)
- Two near-identical blues: `#657EEA` (info) vs `#667EEA` (AI) — kept distinct intentionally.
- Editable avatar `.ei-avatar-circle` uses `box-shadow:0px 10px 20px #00000029` + `blur(2px)`, deviating from the canonical `0px 10px 30px` + `blur(10px)`.
- Two glow recipes: dashboard bars (`#FFFFFF` 0.28 + glow 0.5) vs documented PasswordStrength (`#FFFFFF47` + `color80`). Same intent; pick one when unifying.

*Extracted 2026-06-01 from the approved desktop prototype. Update this file whenever a token/component is added or changed.*
