# Account Universe Simulation — Build Plan

**What:** A single explorable prototype where you step into every type of PlanAfter user
through Sarah Johnson's cast — see their registration/login, and experience the platform
**as them** (who sees what, who can do what) — in all three variants: **web desktop ·
mobile web · mobile app**.

**Status:** PLAN (approved direction 2026-07-14). Grounds on [[role_access_model]] (v3
locked), [[platform_architecture]], EPICS v2 "Plan Types and Management", and the existing
`accounts/` simulation (hub + per-persona journeys) + `onboarding/` flows.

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

---

## Layer 4 — Three variants for every screen
web desktop · mobile web (same responsive HTML, shrink window) · mobile app (separate HTML
in `mobile-app/`, links `../_shared.css` + native chrome).

---

## Layer 5 — Simulator hub ("control room")
One place to pick **persona → flow → role-lens → variant**. Builds on `accounts/index.html`.

---

## Build order (Claude's chosen skeleton-first plan)
1. **Layer 1 locked** (this doc) + reconcile the surname inconsistency.
2. **Layer 5 hub skeleton** — the control room that everything hangs off.
3. **One full vertical slice** as the proven template: Sarah → register → PlanOwner dashboard → in all 3 variants.
4. **Fan out** the remaining personas (role-lens views + flows), 3 variants each.
5. Polish, cross-link, consistency pass.

Related: [[role_access_model]] · [[platform_architecture]] · [[accounts_simulation_package]] · [[two_prototype_copies]]
