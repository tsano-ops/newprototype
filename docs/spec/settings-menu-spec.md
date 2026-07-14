# PlanAfter — Settings Menu: Deep IA & Functional Spec

**Date:** 2026-07-03 · **Sources:** EPICS v2 (Epics 1, 2, 4, 17–19, 22, 23, 24, 26, 28), Accounts/Roles/BPlans Matrix (12 sheets), UX Settings Menu spec iterations (Aug 2025 + 2026), Role Access Model v3 (LOCKED), Platform Architecture.
**Prototype:** `settings.html` (both copies). Generator: `_gen/settings_main_gen.py`.

---

## 1. First principles (why the menu is shaped this way)

**P1 — Identity ≠ Governance.** WHO you are (name, DOB, citizenships, family, health) lives in **My Profile** — the records system, single source of truth. Settings governs **how the platform behaves**: access, activation, money, communication, compliance. Settings only *mirrors* identity values (read-only pads) + "Manage in My Profile". Duplicate editing = sync bugs + user confusion. (Violetka's explicit note: personal details removed from Settings.)

**P2 — Each card answers exactly one user question.**
| # | Card | The question |
|---|------|--------------|
| 1 | Account & Profile Verification | Кой съм за системата? |
| 2 | Security | Кой може да влезе? |
| 3 | Legacy Mode Activation & Roles | Какво става, когато ме няма? |
| 4 | Subscription & Billing | Кой плаща за какво? |
| 5 | Preferences & Communication | Как да ми говорите? |
| 6 | Support | Къде да получа помощ? |
| 7 | Legal & Compliance | Какво съм приела? |
| 8 | Log Out | Как да изляза? |

Order = lifecycle: identity → protection → legacy → money → communication → help → law → exit. Legacy is #3 (not buried) — it is the product's heart and the most emotionally loaded governance decision.

**P3 — Two levels of depth, never three.** Card (accordion, one open at a time) → Entry (entry-row, one expanded per page) → controls. Anything needing more steps (Take Over, Gift redemption, KYC, Add Family Member) is a **flow** — dedicated screen/modal, launched from an entry, never nested deeper. This keeps Settings scannable and flows testable.

**P4 — Billing is STATE-driven, not a static list.** Matrix Sheet 10 defines 11 subscription states. The visible entries and actions change with state (see §4). A static Plan Management list would show impossible actions.

**P5 — Settings is ROLE-aware.** A free invited account (Executor/Contributor/Beneficiary only) gets a reduced menu (see §5).

**P6 — Every destructive action = canonical popup + explicit consequence copy** (who is affected, what is irreversible). Cancel Plan and Delete Account are *different* actions with different consequences (Matrix open question #5 — closure vs deletion) and must never be one button.

---

## 2. Full IA tree (card → entry → controls)

### Card 1 — Account & Profile Verification `#account`
*"Your login, identity and language. Personal details live in My Profile — the two stay in sync."*

| Entry | Controls | Behavior / rules |
|---|---|---|
| **Profile & Legal Context** | ee-pad: Full Legal Name · fields: DOB, Primary Citizenship, Residence, Marital Status, Legal Jurisdiction · [Manage in My Profile] | Read-only mirror (Epic 4.1.1: two-way sync with Profile). Name+DOB lock after KYC. Jurisdiction = EU 650/2012 choice-of-law; asked lazily when first legal template is created if unset. |
| **Language** | Platform Language picker (EN/BG/DE/FR) · Document Language picker (Auto/…) | Platform = UI. Document = what executors/notaries read; Auto follows jurisdiction. Both feed the legal-template engine. |
| **Contact Information** | ee-pad: login e-mail · fields: secondary e-mail, phone · verified badges · Edit → inline form | Login e-mail change = double confirmation (old+new). Phone = OTP; required if SMS 2FA on. Syncs with Profile → Contact Info card (SSOT there). |
| **Identity Verification** | ee-pad: status (Not Verified/Pending/Verified/Failed) · method picker (Evrotrust/eID) · [Verify Now] | KYC flow: document+selfie. On Verified: locks name+DOB, enables automated death verification. Failed → reason + Retry. Audit: `identity.verified/failed`. |
| **Password** | ee-pad read · edit: current/new/repeat + **strength meter** (Glow Bar) | ≥12 chars mixed. On save: log out all other sessions + require 2FA next login. Audit: `auth.password_changed`. |
| **Data & Account** | rows: Export JSON · Export CSV · **Delete Account** (red) | Single home of data rights (GDPR portal in Card 7 links here). Delete = typed "DELETE" + consequence copy (roles elsewhere end, owners notified, retention rules apply). |

### Card 2 — Security `#security`
*AI Security Advisor strip on top* (Epic 4 + spec 2.5): one dynamic recommendation ("Нямаш security key…") + action. Never more than one at a time.

| Entry | Controls |
|---|---|
| **Two-Factor Authentication** | master toggle · method **radio**: Authenticator (recommended) / SMS / Security Key · [Set Up Authenticator] (QR+6-digit flow) |
| **Devices & Active Sessions** | session rows (device · OS · location · time) + Revoke per row · [Revoke All Sessions] | Revoke = immediate + notification; sensitive action → re-auth if 2FA on (Epic 4.1.3). |
| **Account Recovery** | Backup codes (generate 10, shown once) · recovery e-mail · recovery phone · security questions |
| **Security Notifications & Logs** | toggles: new-login alert, password-change alert · [Export Security Log CSV] |
| **Automatic Log Out** | inactivity picker 10/15/30 min (30-sec warning first) — Epic 4.6 |

### Card 3 — Legacy Mode Activation & Roles `#legacy`
| Entry | Controls | Rules |
|---|---|---|
| **Plan Activation Method** | radio: **Executor Activation** ↔ **Dead Man's Switch**; each shows its own config block | Executor: death-verification picker (Automated Registry / Manual+Certificate / eID), grace delay (None/3/7/14 d), notify-on-activation toggles (Executor/Beneficiaries/Family Contact), KYC prerequisite, notary disclaimer. DMS: inactivity 30/90/120 d, check-in frequency (Monthly/Quarterly/Custom), escalation threshold (2/3/5 missed), reminder channels (E-mail/SMS/Push), "reach you first, then emergency contacts". |
| **Trusted Contacts & Roles** | search filter · roster rows (avatar 40 · role · status colored · access timing) · per-row ⋯: Manage Access → **record's Roles & Access card** / Resend (pending only) / Remove Role · [+ Add Role] · Revoke All (red) | Per-contact granularity (timing Immediate/Scheduled/Post-mortem, scope Vault/Health/Financial/Legal, custom notes) lives on the person's record — Settings shows the roster, the record shows the depth. Epic 4.2.2: statuses Pending/Accepted/Declined, resend rate-limited, revoke = token invalidation + notify + audit. |

*Future (XD):* "Preview as Executor" — simulate what each trusted person will see. Highest-trust feature we can add here.

### Card 4 — Subscription & Billing `#billing` — state-driven
| Entry | Controls | Visibility |
|---|---|---|
| **Current Plan** | ee-pad: tier+coverage badge · renewal · **storage Glow Bar** · [Take Over]/[Change Plan] | always |
| **Who Pays for You** | ee-pad: sponsor + expiry · advance-notice note · [Take Over Payment] | only Sponsored / Gifted / Promo states |
| **People You Pay For** | seat-pricing note · person rows (seat €50/yr · gift w/ end date) + ⋯ Remove/Invoice · [+ Add Family Member] | only when user is a payer for others |
| **Gifting** | recipient e-mail + plan picker + period picker + [Send Gift] | always (gifts are for set periods; 30-day redemption; recipient pays nothing) |
| **Payment Methods** | default **radio** per method · [Add Card] [Add SEPA] [Apply Promo Code] | always (empty state if none) |
| **Billing History** | invoice rows (date · what · amount · Paid) + PDF | always; sponsor gets own-plan invoices |
| **Referrals & Credits** | ee-pad referral link + [Copy] · credit balance | always |
| **Plan Management** | action rows **filtered by state** (below) + Cancel Plan (red, chained: → "Delete Account Too?") | always |

**State → available actions (Matrix Sheets 1, 6, 10):**
| State | Plan Management shows |
|---|---|
| Active (self-paid Individual) | Upgrade/Downgrade · Upgrade to Family · Hand Over · Join Family · Pause · Cancel |
| Active (Family payer) | Downgrade · Add/Remove Member · Hand Over · Cancel |
| Family member (non-payer) | Take Over · Hand Over · Leave Family |
| **Sponsored** (company/person) ← demo state | Take Over · Hand Over · Join Family · Promo Code · Cancel |
| Gifted | Upgrade · Take Over (before expiry) · Join Family · Cancel |
| Ending Sponsorship / Grace / Payment Failed | **Take Over is the hero action** + banner; everything else secondary |
| Pending Downgrade | Cancel pending downgrade · everything else |
| Free (no plan) | **Become a Plan Owner** + Hand Over + Join Family only |
| Cancelled/Expired | Re-activate · Delete Account |
| Legacy Mode | (owner deceased) — Settings frozen; Legacy Access purchase lives in the role UIs |

### Card 5 — Preferences & Communication `#preferences` / `#notifications`
Notifications (channels + frequency + test + categories) · Billing & Renewal Notices (Always On — CRD/UCPD) · Accessibility (text size, contrast, screen reader) · AI Preferences (tone, proactivity, data permissions) · Privacy & Sharing Consents (executor structure-preview toggle, activity visibility Private/Limited/Full).

### Card 6 — Support `#support`
Help Center (live search over KB) · Support Tickets (subject/description/priority → tracked rows w/ status) · Chatbot & Feedback (AI focus + NPS 0–10 + comment) · Premium Support & Legal Help (SLA upsell + Marketplace booking).

### Card 7 — Legal & Compliance `#legal`
Policies (Terms w/ version+changelog, Privacy, Cookie, Subprocessors) · GDPR Rights Portal (Export/Restrict/Delete → routes to Card 1 Data & Account for the destructive path) · Consent History (binding, dated) · Audit Log (timeline + CSV export).

### Card 8 — Log Out `#logout`
Two action entries: this device / all devices. Inactivity auto-logout config lives in Security (it's protection, not exit).

---

## 3. Role variants (P5)
| Menu part | PlanOwner | Invited-only (free) | Sponsored PlanOwner |
|---|---|---|---|
| Account / Security / Preferences / Support / Legal / Log Out | full | full | full |
| Legacy Mode | full | **hidden** (no own plan) | full |
| Billing | full, state-filtered | **Become a Plan Owner** + Join Family + Hand Over only | full + Who Pays for You |
| Trusted Contacts | full roster | hidden (their roles appear in Plans Shared With Me) | full |

## 4. Cross-links (single sources of truth)
- Contact e-mail/phone ↔ Profile → Contact Info card (SSOT: profile).
- Trusted contact granular access ↔ person record → Roles & Access card (SSOT: record).
- Family seats ↔ My Family records (adding a seat creates/links a family record — Matrix journey).
- Data rights: Card 7 GDPR → Card 1 Data & Account (one home).
- Header avatar dropdown: Settings→page, Privacy & Security→`#security`, Billing & Subscription→`#billing`, Help & Support→`#support`, Terms & Privacy→`#legal` (wired in `_shared.js`). Plan Overview → dashboard progress (NOT settings).
- Sidebar plan-strip ("Covered By Allianz · Take Over") → `settings.html#billing`.

## 5. Notifications hooks (Matrix Sheet 11)
Settings changes that MUST notify: password change, new login, session revoked, 2FA change, role invite/revoke, activation-method change, take-over initiated/completed, sponsorship ending (45d+1d), gift sent/redeemed, plan change, payment failed, account closure (notifies trusted contacts — Epic 4.5.2).

## 6. Design language (locked by iteration with Violetka, 2026-07-03)
1. Sub-sections = **canonical entry rows**: 60px icon circle (Heroicon 20/1.5) + title + *current value* as sub (colored status: green Verified/Accepted, orange Pending, red Not Verified). One expanded per page.
2. Expand body = canonical geometry (30/100 → 400px content, aligned under the icon).
3. **Key value of each entry sits in an `ee-pad`** (Contact Info language: bordered 20-radius pad, 600 16/24, label below at 20px inset). Secondary values = flex `data-value/label` clusters at 20px inset.
4. Lists = transparent rows with hairline separators (no grey fills), 13px, action link right (black; red only for destructive).
5. People = compact avatar list rows (40px photo, role • status, ⋯ entry-menu). Never big summary cards here (Violetka), never bare rows without avatars.
6. Toggles = `.ap-toggle-switch`; either/or = green-dot radio rows; selections = `.doc-dropdown` pickers with ✓.
7. Forms (Gift, Ticket, Password) = ci-edit inputs + pickers + `ei-save` arrow button; validation = `.error` on input wrap.
8. Progress/quantities = Glow Bar (storage, password strength).
9. AI Advisor = one `ee-pad` strip with sparkles icon at the top of Security. Max one recommendation.
10. Copy: ≤1 line per description; consequences live in the confirm popups.

## 7. Open questions (carried from Matrix Sheet 12 + new)
1. "Essential" vs "Basic" naming (Matrix 1.0) — Settings uses Essential.
2. Downgrade timing: immediate vs next renewal (Matrix 2.0) — prototype says "next billing cycle".
3. Closure vs deletion states (Matrix 5.0) — prototype separates Cancel Plan / Delete Account; final retention policy TBD.
4. Sponsor top-up (company pays Essential, user wants Premium) — affects Who Pays for You actions.
5. Executor document download rights post-mortem (Matrix 7.0) — affects per-contact preferences.
6. Right panel on Settings: proposal — "Plan Health" mini-card (2FA ✓ / Verified ✗ / Coverage until…) instead of generic progress. Needs XD.
7. Full flow screens needed in XD: Take Over, Change Plan, Add Family Member, Gift redemption, KYC stepper, Authenticator setup, Backup codes.
