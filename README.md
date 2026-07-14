# PlanAfter — HTML Prototype

Standalone HTML/CSS/JS prototype of the PlanAfter web application — a life and estate planning platform that helps people organize, protect, and share their most important information (assets, family, health, legal documents, legacy letters) with trusted people.

This folder is the complete prototype — open `index.html` directly in a browser, or run a local server for the best experience.

---

## Quick start

### Option 1 — Local server (recommended)

Requires [Node.js](https://nodejs.org/) (any recent version).

```bash
cd PlanAfter-Prototype
npm start
```

This installs `live-server` on first run and opens the prototype at <http://localhost:8080/>. Live-reload is enabled — edits to any file refresh the browser automatically.

### Option 2 — Open directly in a browser

Double-click `index.html`. Most pages work, but some features that rely on `fetch()` for partials (e.g. shared tab content) need a local server, so prefer Option 1 when possible.

### Option 3 — Any other static server

Any tool that serves static files works. Examples:

```bash
# Python 3
python3 -m http.server 8080

# PHP
php -S localhost:8080

# Ruby
ruby -run -e httpd . -p 8080
```

Then open <http://localhost:8080/>.

---

## Where to start exploring

| Page | Purpose |
|---|---|
| `index.html` | **Dashboard** — main entry, Welcome back greeting, progress overview, today's tasks, recent activity, key people, quick actions, articles |
| `profile.html` | My Profile — Sarah Johnson's full record with Essential Info / Contact / Family & Relationships / Medical / Education / Employment / Beliefs / Documents cards |
| `family.html` | My Family — family tree + member list |
| `network.html` | My Network — professional contacts (doctor, lawyer, banker, executor) |
| `assets.html` | Assets & Liabilities — tile grid of all assets |
| `record-asset.html` | Single asset record (Bank Account) with 6 Overview cards + Documents/Credentials/Related Contacts tabs |
| `record.html` | Generic person record (works for any family/network person — `record.html#<id>`) |
| `vault.html` | Vault — secure document storage |
| `mobile-dashboard.html` | Mobile dashboard view (sized for phone — use device emulator at 414×896 viewport) |
| `print-document.html` | Print preview — exportable PDF of profile |

The sidebar on each page links to all sections.

---

## Project structure

```
PlanAfter-Prototype/
├── index.html, profile.html, ...     ← page entry points
├── _shared.css                       ← single shared stylesheet (design system)
├── _shared.js                        ← single shared JS (all interactions)
├── _data/                            ← data stores (peopleStore, entriesStore, persistence)
│   ├── peopleStore.js                ← all Person Records (Plan Owner + family + network)
│   ├── entriesStore.js               ← Medical/Education/etc. entries
│   ├── persistence.js                ← localStorage save/load layer
│   └── ...
├── partials/                         ← reusable HTML fragments (tab content)
├── img/                              ← all images / icons / SVGs (~26 MB)
├── fonts/                            ← (uses Google Fonts — no local fonts needed)
└── print/                            ← print pages (separate from main app)
```

---

## Design system

The prototype is **pixel-perfect** to an Adobe XD design system. Key principles:

- **Glassmorphic UI** — `rgba(255,255,255,0.33)` cards with `backdrop-filter: blur(10px)` and `0px 10px 30px #00000029` shadows
- **Typography** — Source Serif 4 for headings, Inter for body
- **Two-circle avatars** — 80×80 white-33% outer pad + 60×60 100% white inner photo
- **Canonical patterns** — `.ee-person-card` (linked summary), `.entry-row` (document/entry list), `.entry-menu` (3-dot dropdown), `.ee-pad` (notes textarea), `.ei-save-btn-wrap` (Save arrow button), `.ai-card-col4` (AI Assistant panel with cosmic particles video)
- **No-photo initials** — Source Serif 4 600 24/1, `rgba(0,0,0,0.4)`, `letter-spacing: 0.05em` on white background
- **Glow Bar pattern** — 4px height progress bars with inset white highlight + colored glow

All styling lives in `_shared.css`. Don't add per-page stylesheets — extend the canonical patterns instead.

---

## Data

Data is in-memory (JavaScript objects in `_data/*.js`), with optional persistence via `localStorage` (`_data/persistence.js`). The default seed includes:

- **Sarah Johnson** (Plan Owner)
- **John Johnson** (Husband)
- **Emma, Liam, Lisa, Noah** (Children)
- **Mary, Robert Smith** (Parents)
- **Enzo** (Pet — Beagle)
- **Jack Daniel** (Former spouse)
- **Dr. Emily White** (Executor)
- **Attorney Mark Davis** (Contributor)
- **Gregory House** (Doctor)
- **Rosen Kalinov** (Banker)

To reset the data state, clear localStorage in the browser DevTools (`Application → Local Storage → clear`).

---

## Browser support

Tested in Chrome / Safari / Firefox (latest). Uses modern CSS (backdrop-filter, CSS grid, `position: sticky`) — Safari 14+, Chrome 90+, Firefox 103+.

---

## License

Internal — © PlanAfter. Not for redistribution.
