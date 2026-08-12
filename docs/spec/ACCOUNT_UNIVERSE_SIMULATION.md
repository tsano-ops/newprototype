# Account Universe Simulation — Build Plan

**What:** A single explorable prototype where you step into every type of PlanAfter user
through Sarah Johnson's cast — see their registration/login, and experience the platform
**as them** (who sees what, who can do what) — in all three variants: **web desktop ·
mobile web · mobile app**.

**Status:** PLAN (approved direction 2026-07-14). Grounds on [[role_access_model]] (v3
locked), [[platform_architecture]], EPICS v2 "Plan Types and Management", and the existing
`accounts/` simulation (hub + per-persona journeys) + `onboarding/` flows.

**⭐ CANONICAL SOURCE — the Accounts/Roles/Plans Matrix** (Violetka, 2026-07-14):
`docs/spec/accounts-matrix/PlanAfter_Accounts_Roles_Plans_Matrix.xlsx` — 12 sheets:
Account types · Pricing · Role coexistence · Role definitions · **Role × Action** (permission
detail for role-lens views) · **Journeys** (Entry Point vs Inside-Platform actions per plan
type — drives the hub) · **Scenarios** (14) · **Edge cases** (~50) · **Family split** · States
(11) · Notifications · Open questions. **The simulation is MATRIX-DRIVEN:** the hub is the
interactive version of this spreadsheet; scenario coverage = this matrix's Scenarios + Edge
cases. Still-open product questions (Essential-vs-Basic name, downgrade timing, Executor
preview/download, Admin+role combining) are FLAGGED, not resolved.

**Decisions locked (Violetka, 2026-07-14):**
- Depth of role views = **full working role-lens dashboards** (not storyboard).
- Cast = family **+ external people** (attorney, friend, employer) for full role / account
  type / trigger coverage.
- Build order = Claude's call → **skeleton first** (this matrix + simulator hub), then one
  full vertical slice as the template, then fan out.

---

## ⚠️ Open inconsistency to reconcile (flagged, do not silently fix)
The `accounts/` simulation uses surname **Johnson** (Sarah / John / Emma / Noah).
The core seed data (`_data/peopleStore.js`, `people-records-seed.js`) uses **Smith / Doe**
(John Smith, Mary Smith, Jane Doe = former spouse, Robert Smith = grandfather).
Everything must be connected/consistent → **decide one canonical surname set before wiring
the role-lens views to real plan data.** Attorney **Mark Davis** (`mdavis`) is already real
in the prototype and is reused as-is.

---

## Layer 1 — The Cast (persona × role × account × access × entry)

Covers all 4 roles, 4 plan types (Paid / Free / Gifted / Sponsored), 4 triggers
(Immediate / Date / Event / Post-Mortem), 3 access levels, and role accumulation.

### Family (from the accounts hub — canonical)
| Persona | Rel. to Sarah | Role(s) | Plan / payment | Enters via | Access level · Trigger | Banner |
|---|---|---|---|---|---|---|
| **Sarah Johnson** | self | **PlanOwner** | Paid Family (Essential/Premium) | website self-serve | owner · — | Covered by Me |
| **John Johnson** | husband | **PlanOwner (2nd on Family Plan)** + **Executor** of Sarah (2 roles, accumulate) | Family Plan 2nd seat (50%) + invited Executor | Executor email (Accept/Decline) + Family Plan link | own plan: full edit · as Sarah's Executor: Release Task 🟢 metadata-only · Post-Mortem | Paid by Sarah |
| **Emma Johnson** | daughter | **Contributor** + own PlanOwner | invited + **Sponsored** (employer) | Contributor email + employer sponsor | Contributor Suggestive 🔵 · Immediate | Sponsored by [Employer] |
| **Noah Johnson** | son | **Beneficiary** | free invited → Legacy €12 | Beneficiary email + mandatory login | Read-Only 🟠 · Post-Mortem / Date | — |
| **Robert Smith** | father | **PlanOwner (Gifted)** | **Gifted** by Sarah | gift activation email | owner (his own plan) · — | Gifted by Sarah |

### External (added for full coverage)
| Persona | Rel. to Sarah | Role(s) | Plan / payment | Enters via | Access level · Trigger | Demonstrates |
|---|---|---|---|---|---|---|
| **Mark Davis** | family attorney | **Executor (professional)** | free invited | Executor email | Release Task 🟢 metadata-only · Post-Mortem / Event | professional Executor + Attorney-vs-Executor distinction |
| **[Friend — name TBC]** | close friend | **Beneficiary (event-triggered)** | free invited → Legacy €12 | Beneficiary email | Read-Only 🟠 · **Specific Event** | EVENT trigger + Beneficiary Access Task (e.g. deliver a letter on a date/milestone) |
| **[Employer / Org — name TBC]** | Emma's employer | **Sponsor / Corporate** | B2B2C dashboard-only | institutional partner | company dashboard (aggregate only, no plan content) | Sponsored plan + company account + Resell path |

### Entry sources demonstrated (ways in, not new people)
website self-serve · **insurance invite** (Allianz — exists) · employer invite · access-code /
promo · gift activation · invited-role emails. Each persona uses its true door.

---

## Layer 2 — Registration / Login flows (per persona)
- **Self-serve** (Sarah): source-select → sign-up → verify → profile-setup → plan-selection → payment → success
- **Invited** (John / Emma / Noah / Mark / Friend): email → Accept/Decline → register → mandatory login
- **Gifted** (Robert): gift email → activate → register
- **Sponsored / Insurance / Employer / Code**: covered flow ("nothing to pay", Total €0)

Much exists already in `accounts/` (per-persona register/verify/welcome/sign-in/inbox/dashboard)
and `onboarding/` — consolidate + complete, don't restart.

---

## Layer 3 — "Who sees what / who can do what" (full role-lens views)
The SAME Sarah plan, filtered through each role's permissions:
| Role | Sees | Can do |
|---|---|---|
| **PlanOwner** (Sarah) | full 8 sections | edit everything |
| **Contributor** (Emma) | only scoped records/fields | **suggestions only** (PO approves) + suggestion tasks |
| **Executor** (John / Mark) | **metadata only** | delivery-without-disclosure, post-mortem/event tasks |
| **Beneficiary** (Noah / Friend) | read-only assigned content | view only, Legacy Mode |

### Layer 3b — Family Plan shared co-editing (two PlanOwners) — CANONICAL
**Scenario: Sarah + John (spouses on one Family Plan).** Spec-supported, does NOT break the
Single-Author Rule — because BOTH are PlanOwners, each editing. Model (EPICS lines 1051, 1068,
4966, 5385):
- Family Plan = **two separate PlanOwner accounts** (primary full price, 2nd at 50%), NOT one
  combined profile. John's own plan is his; Sarah's is hers.
- **Shared + synchronized between both account holders:** My Profile, My Family, Family Tree
  (spec explicit) — a change by either syncs live to the other. Each holder's My Profile record
  becomes the other's Family member record.
- Either can **separate** the Family Plan later; the link ends, both continue independently.
- Roles accumulate: John is also Sarah's **Executor** (metadata-only on her plan), distinct
  from his co-PlanOwner editing of the shared family context.

**Shared set (RESOLVED — Violetka 2026-07-14):** the entire **"Me, Family & Network" section —
My Profile + My Family + My Network + Family Tree** — is shared, synchronized, and editable by
BOTH Family-Plan PlanOwners. (Spec explicitly names Profile/Family/Family Tree; My Network added
per Violetka's explicit request, backed by the "contacts always shared" clause, line 4966.)

**Simulation must show:** both PlanOwners (Sarah + John) logged in side by side (or a toggle),
each editing My Family / My Network / Family Tree, the change appearing live in the other's
view (sync).

### Layer 3c — Family Plan LIFECYCLE simulation (join → shared → separate)
Must be simulatable end to end:

1. **Join** — Sarah invites a 2nd account holder to her Family Plan (email / code; EPICS
   "Sponsored by Family Member — invitation by email/code"). Invitee becomes a 2nd full
   PlanOwner (50% seat, "Paid by Sarah"). From that moment the **Me/Family/Network + Family
   Tree** shared layer begins **syncing live** between the two (Layer 3b).
2. **Shared/live** — both edit; each change appears in the other's view (sync). Everything
   ELSE (each Vault, roles, privacy, other plan sections) stays private per account (spec 4968:
   "independently full-featured").
3. **Separate / cancel** (from Billing → "split from adjacent account", spec 4772/4966) — on
   split:
   - **RULE (Violetka 2026-07-14, fills a spec gap):** everything shared up to that moment is
     **DUPLICATED into both profiles — each keeps a full snapshot copy** of the shared
     Me/Family/Network/Family-Tree data.
   - The link ends; both continue independently. **From then on each edits their own copy and
     no longer sees the other's changes.**
   - Spec only says "both continue independently" (4966) — the duplicate-snapshot semantics are
     this product decision, **CONFIRMED by the Matrix** (Edge cases → "Family split with shared
     records" → *"Preserve personal data; convert shared data to snapshot or duplicated"*). The
     Matrix's "no copy/migration" note (Family split sheet) refers to BILLING only, not content.

**Simulation must let you trigger:** invite-join, live co-edit + sync, then Separate → show the
snapshot duplication and the subsequent divergence (a change on one side NOT appearing on the
other).

---

## Layer 4 — Three variants for every screen
web desktop · mobile web (same responsive HTML, shrink window) · mobile app (separate HTML
in `mobile-app/`, links `../_shared.css` + native chrome).

---

## Layer 5 — Simulator hub ("control room") = the interactive Matrix
The hub IS the clickable version of the Accounts/Roles/Plans Matrix. One run is selected on
**4 axes** (mirrors the matrix's Journeys sheet — Entry Point vs Inside-Platform):

1. **WHO** — persona / account-type (row): Sarah, John, Emma, Noah, Robert, Mark, Grace + the
   account-type entries (Sponsored/Gifted/Promo/Corporate/Admin).
2. **HOW they enter** — a toggle:
   - **Register / Onboard** — replay their true entry door (self-serve · invited email ·
     gift · sponsor · code), ending by landing inside the platform as them.
   - **Enter as them** — skip registration, jump straight in already logged in as them, in
     their role-lens view.
3. **Scenario / action** (optional) — pick a lifecycle scenario from the matrix to run:
   upgrade · downgrade · take-over · family join · family split · death→Legacy · etc.
4. **Variant** — web desktop · mobile web · mobile app.

→ **one run = persona × [Register | Enter as them] × (scenario) × variant.**
Builds on `accounts/index.html`.

---

## Build order (Claude's chosen skeleton-first plan)
1. **Layer 1 locked** (this doc) + reconcile the surname inconsistency.
2. **Layer 5 hub skeleton** — the control room that everything hangs off.
3. **One full vertical slice** as the proven template: Sarah → register → PlanOwner dashboard → in all 3 variants.
4. **Fan out** the remaining personas (role-lens views + flows), 3 variants each.
5. Polish, cross-link, consistency pass.

Related: [[role_access_model]] · [[platform_architecture]] · [[accounts_simulation_package]] · [[two_prototype_copies]]
