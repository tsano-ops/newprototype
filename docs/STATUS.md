# PlanAfter Prototype — STATUS (READ FIRST EVERY SESSION)

_Last updated: 2026-07-16_

This is the single "where are we" handoff file. A new chat reads this first and knows
exactly what we're doing, what's done, and what's next. Update it at the end of every session.

---

## 0. How to resume (read order for a fresh chat)
1. `CLAUDE.md` — rules, tech stack, conventions, design-system discipline
2. **THIS FILE** (`docs/STATUS.md`) — current state, model, what's next
3. `docs/design/DESIGN_SYSTEM_LIVE.md` — confirmed components & patterns
4. Auto-loaded memory index (`MEMORY.md`)

---

## 1. Working model (LOCKED 2026-07-16)
- **We build & polish MAINLY on SARAH** (root of `html-prototype`). Sarah is the MASTER
  because the XD visualizations exist for her.
- **Every APPROVED change on Sarah is then propagated to the other accounts**, adapted to
  each account's own truth (own data, own photo-or-initials, own perspective).
- **Design/structure/components copy 1:1 across accounts; DATA stays per-account.**

### KEY DATA RULE — a person's OWN account ≠ Sarah's RECORD of that person
- In **Sarah's** account she has a **record of John** — photo SHE uploaded, her data about him.
- **John's OWN account** is separate: if John set no photo → **initials "JJ"**, NOT the photo
  Sarah put on her record of him. Two different files, two different truths.

---

## 2. Two working copies + GitHub
- **SOURCE** (edit here; served at `localhost:8100`):
  `/Users/violetka.alexieva/Desktop/PlanAfter-Prototype` — git repo, **no remote**.
- **REPO MIRROR** (commit here → GitHub):
  `/Users/violetka.alexieva/Desktop/PlanAfter/planafter/html-prototype`
- **GitHub remote:** `origin → https://github.com/PADevTeam/PlanAfter.git`
  (branch `feature/html-prototype-design-system`).
- **Flow every change:** edit SOURCE → mirror to REPO → `diff -q` to verify → commit in REPO
  → **push to origin**. Commits end with `Co-Authored-By: Claude Opus 4.8 <noreply@anthropic.com>`.
- **Cache-busting:** `_shared.js?v=…` on every page; bump the version across all pages after any
  `_shared.js` edit. Current: `v=20260716dev6`.

---

## 3. Account folders (the model)
```
html-prototype/
  index.html, family.html, settings.html, vault.html, …   ← SARAH (master, XD-backed)
  _shared.js, _shared.css, img/                            ← shared design system (reaches ALL)
  onboarding/                                              ← registration + auth flow
  accounts/
    john/     ← John   — Executor + Beneficiary, covered by Sarah's family seat; his OWN data
    emma/     ← Emma   — Contributor
    noah/     ← Noah   — Beneficiary
    robert/   ← Robert — Gifted plan
    test/     ← DAY-ONE account (TO BUILD) — registration seed only, everything else empty
  docs/                                                    ← specs, design system, THIS status
```

### The "day-one" test account (agreed, not yet built)
A new account is **not truly empty** — registration already collected seed data:
**first + last name, e-mail, phone (mobile), date of birth, country/nationality** (password = auth).
Everything else is EMPTY: **no photo → initials**, no family, no network, no assets/liabilities,
empty vault, no health data, no tasks, no documents, no will, no legacy, no plan-shares.
It proves every section's first-run/empty state, and is the clean template for "how an account fills up".

---

## 4. Status by account
- **Sarah (root):** MASTER, fully populated, actively worked.
- **John / Emma / Noah / Robert:** each has journey pages (inbox / register / verify / welcome /
  sign-in) + a `dashboard.html` (~930 lines, own `_shared.js`, own name). **NOT yet synced** to
  Sarah's approved design; identities only partially their own.
- **test/:** NOT built yet.

---

## 5. Open decisions (awaiting Violetka — do not proceed until confirmed)
- **Folder model:** keep `root = Sarah` + `accounts/<user>/` (recommended, safe) **vs** move
  everyone into `accounts/` incl. `accounts/sarah/` (symmetric but big move / link-fixing). → PENDING
- **Test account identity:** new invented person ("Test User") **vs** "empty John". → PENDING
- **Test account start:** starts **free / just-registered** **vs** immediately **after paying** a plan. → PENDING
- **Per-account scope:** build John fully first as the template, then replicate **vs** dashboard+core
  pages for all at once. → PENDING

---

## 6. Simulator (dev) — quick reference
- Bottom-right **"Simulate"** pill → Account Simulator panel (dev only, hidden from real users).
- Top banner shows **Now previewing: <account>**; legend ① tap account · ② change parameters/journeys.
- Currently toggles **state on Sarah's pages** (plan strip, coverage, roster-perspective on settings).
- **Planned change:** become a **navigator** — picking an account opens that account's OWN files
  (its folder), per the working model above.

---

## 7. Done recently (all committed AND PUSHED to GitHub; latest at top)
- `11559f3` unify family seat count 2→3 + dynamic from the seats stepper (single source PA.STRIP)
- `0eb16fa` add this STATUS.md (cross-chat continuity)
- `08ca938` forgot-password layout fix + Account Simulator made self-explanatory
- `fcfdbb7` shared-family-workspace banner + login/forgot screens + simulator + ledger→notifications
- `6cc0346` generic Sign In + Forgot Password (canonical `.onb-*`)
- ✅ 2026-07-16: all local commits PUSHED to origin (GitHub backup up to date).

### Verified working (live simulator test 2026-07-16)
- Simulator switches every plan type live (green/orange/blue/purple/red strips) + banner + PREVIEWING chip.
- Settings reflects plan (Account Health state-aware, billing card, ledger events).
- Strip persists cross-page. Seat count now consistent (3) everywhere + follows the stepper.

### Login is now REAL (2026-07-16)
- Generic sign-in: e-mail routing to each account's pages + "Demo accounts" one-tap team pick
  (Sarah/John/Emma/Noah/Robert) + "Create an account" (new user → sign-up).
- Reusable strip opt-out: PA.applyStrip skips any strip with [data-pa-strip-lock] — an account's
  own tailored strip is fixed, never repainted by global state (no cross-account leak).

### Account templates
- **John — DONE (first fully-correct template):** free invited Executor. Navy invited strip
  (locked), single centre AI (col4 hidden on dashboard), "Start your own plan" CTA in the right
  column, John's identity throughout. Persona folders accounts/john|emma|noah|robert now in
  the repo/GitHub (were working-copy-only before).
- **Next:** apply the same to Emma (Contributor), Noah (Beneficiary), Robert (Gift).

### Still open (known gaps)
- Sarah's pages: previewing another account via the simulator still shows Sarah's identity —
  full per-page identity is the deeper folder-model work.
- 3 strip states not built (catalog "предстои"): Sponsored by PlanOwner, Promo-coded free, Corporate read-only.
- Cosmetic: on a persona page reached by direct URL, the Simulate dev pill may show the last
  global state label — the strip itself is correct (locked).

---

## 8. Next up
- Confirm the 4 open decisions in §5.
- Then: build the **day-one test account** as the clean template, and start syncing the
  other accounts to Sarah's approved design (data-per-account).
