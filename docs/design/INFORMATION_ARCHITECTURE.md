# Information Architecture — Record vs Account vs Platform

**The question:** the same fields (Name, DOB, citizenship, email, phone) live in BOTH My Profile (the record) AND Settings. Where do you edit them? Does one update the other? What is "Account" vs "Platform"? This doc is the model that makes it professional and unconfusing.

---

## The three domains (clean definitions — memorize these)

### 1. RECORD (My Profile) = WHO YOU ARE
The full, rich content about you — for you to build and for your loved ones to read one day.
Identity · contact · family · medical · education · beliefs · goals · documents.
**This is content authoring.** You BUILD your life record here. It is the source of truth for everything about *you as a person*.

### 2. ACCOUNT (Settings → Account) = HOW YOU ACCESS & PROTECT THE LOGIN
The operational identity of your *account credential* — nothing about your life story.
Login e-mail · password · 2-factor · identity verification · recovery · active sessions · data export/delete · subscription & billing.
**This is account operations.** Not who you are — how you get in and keep it safe.

### 3. PLATFORM (Settings → Platform) = HOW THE APP BEHAVES FOR YOU
How the software works — nothing about who you are.
Platform language · document language · appearance (theme) · date/number format · notifications · accessibility · AI preferences.
**This is app behaviour.** Not your identity — the environment you use it in.

> One-line test: **Record = who I am. Account = how I log in & pay. Platform = how the app looks & talks.**

---

## The overlap — why some fields feel like they belong to two places
A few fields have BOTH a content meaning AND a legal/account meaning:
| Field | Content meaning (record) | Legal/account meaning |
|---|---|---|
| **Name + Date of Birth** | who you are | **locked by identity verification** — the legal identity that governs your plan |
| **Citizenship + Residence** | facts about you | **determine which inheritance law applies** to the whole plan |
| **Primary e-mail** | a way to reach you | it is also your **login credential** |

Because these matter legally, Settings *shows* them — but that does NOT mean two editable copies.

---

## The rule that removes the confusion: ONE source of truth, purposeful views

**The record owns the data. Settings shows a VIEW with a purpose — never a diverging duplicate editor.**

| Field group | Source of truth | Editable in | Settings shows | Sync |
|---|---|---|---|---|
| Name, DOB | **Record → Essential Info** | Record; Settings mirrors the SAME store | read + a legal note "locked after verification" | one store, two-way |
| Citizenship, Residence, Marital, Jurisdiction | **Record → Essential Info** | Record; Settings (legal lens) | "these decide your inheritance law" + edit that writes the same store | one store, two-way |
| Gender, Place of Birth, Blood Type, address, secondary email/phone | **Record → Essential/Contact Info** | Record ONLY | — (not shown in Settings) | n/a — pure profile content |
| **Marital Status** | **DERIVED from Family & Relationships** | not editable anywhere — add the relationship | read-only + "set by Family & Relationships" | n/a — computed |
| **Login e-mail** | **Account** | Settings → Account (with double-confirm) | the credential + verified status | record *displays* it as contact; changing the LOGIN is an account action |
| Password, 2FA, verification, recovery, sessions, export/delete, billing | **Account** | Settings → Account ONLY | full controls | never in the record |
| Language, theme, formats, notifications, AI | **Platform** | Settings → Platform ONLY | full controls | per-device / per-account preference |

### What this means concretely
- **Profile & Legal Context (Settings)** stays — but its JOB is the **legal lens**, not a second profile editor: it surfaces the fields that govern the plan (name/DOB lock, jurisdiction) and edits write to the **same record store** (`planafter:legal:v1`). It is NOT where you manage your gender, blood type, or address — that's the record.
- **Contact Information (Settings)** should shrink to the **login e-mail + verified status** (an account credential). Secondary e-mails, phones, addresses are profile content → edit in the record. Showing all of them in Settings is the duplication that confuses.
- Everything else in the Account card (Password, Verification, Your Data) is genuinely account-only — correct where it is.

---

## Derived fields — two sub-classes: PURE computed vs DERIVE-DEFAULT + overridable
A class of fields is a *function of other data*. But there are two kinds (Violetka 2026-07-14 "не е ли по-смислено да можеш да го едитнеш?"):

**A) Pure computed — never editable, no override** (an override would be nonsense): Age (math from DOB), Account Health / progress (measured), Next Charge (computed).

**B) Derive-default + overridable — smart default from the source, but you CAN set it deliberately, with a contradiction flag.** The RIGHT model for marital status and jurisdiction, because real life has cases the data graph doesn't capture (married but spouse not added yet; separated not divorced; prefer not to link a person). **The product ALREADY does this on Legal Jurisdiction** (Auto — matches residence, OR pick manually) — marital status should reuse that proven pattern, not invent a new one.

The overridable pattern, in three parts:
1. **Smart default** — add a Spouse in Family & Relationships -> status auto-sets to *Married*, labelled "from Family & Relationships." Zero work, zero contradiction.
2. **Manual override** — you can set it directly; the field then shows "set manually."
3. **Contradiction flag** — set *Single* while a Spouse exists -> a quiet note: "You've marked yourself Single but Nadya is your Spouse - update one?" Keeps the data honest without blocking you.

**Edited in the record** (Essential Info); Settings shows it **read-only** (the legal lens) with the derivation note.

### The override IS a guided flow — "with whom?" (Violetka 2026-07-14)
Even better than a contradiction flag *after* the fact: changing marital status to a partnered state **prompts for the person**, so a contradiction can never form. Setting the status isn't picking a word — it's answering *who?*:
| Set to | Prompt | Result |
|---|---|---|
| **Married / Registered Partnership** | "Who is your spouse/partner? **[Link an existing profile] [Add a new person]**" | creates the Spouse/Partner relationship in Family & Relationships |
| **Widowed** | "Who was your spouse?" | links a deceased profile, or marks the existing spouse deceased |
| **Divorced** | "From whom? (optional)" | links/marks an ex-spouse; can skip |
| **Single** while a spouse exists | "You have a spouse recorded — remove the relationship?" | keeps status + graph consistent |

**Why this is the best model:** the status and the relationship graph are kept consistent *by construction* — you can't be "Married" with no spouse, because the act of setting "Married" walks you into attaching one. It reuses the platform's existing **"link existing person or add new"** picker (same as Add Role / Add Family Member) — zero new components. Forward (add relationship → status derives) and backward (set status → create relationship) both end at the same single truth.

| Derived field | Computed from | Rule |
|---|---|---|
| **Marital Status** (derive-default + overridable) | **Family & Relationships** | Auto: Spouse -> *Married*, Registered Partner -> *Registered Partnership*, Divorced -> *Divorced*, deceased spouse -> *Widowed*, none -> *Single*. **Overridable** manually; contradiction with a recorded relationship raises a gentle flag. |
| **Legal Jurisdiction** (derive-default + overridable) | Country of Residence | Auto -> residence country's inheritance law; **overridable** manually. The precedent marital status copies. |
| **Age** | Date of Birth | always computed, never stored |
| **Account Health / plan progress** | the actual data you've entered | measured, not set |
| **Next Charge / renewal** | plan + seats + cycle | computed from the subscription |

**Why this matters for the record <-> Settings question:** marital status appears in BOTH Essential Info and Settings -> Profile & Legal Context as if it were editable. It should be **read-only in both**, with a note "set by your Family & Relationships." One truth (the relationship), zero contradiction, nothing to sync - because there is only ever one place it's authored (the relationship itself).

This also *simplifies* the sync problem below: the fewer directly-editable overlapping fields, the less two-way syncing you need. Derive what you can; sync only the genuine primary fields (name, DOB, citizenship, residence, login e-mail).

---

## The sync architecture (one store, two views, two-way)
```
        ┌─────────────────────────────┐
        │  planafter:legal:v1  (store) │  ← single source of truth for the legal-identity fields
        └───────────┬─────────────────┘
          writes ▲  │  ▼ reads
      ┌───────────┴──┐   ┌──┴───────────────┐
      │ My Profile   │   │ Settings →       │
      │ Essential    │   │ Profile & Legal  │
      │ Info (edit)  │   │ Context (edit)   │
      └──────────────┘   └──────────────────┘
   Edit in EITHER → writes the store → BOTH views update. No divergence.
```
**Status today:** Settings edits already persist to `planafter:legal:v1` and re-render its own view (built v21.63). **Not yet two-way:** `profile.html` does not yet READ that store on load — so a Settings edit doesn't yet reflect in the record. That's the one build task to make the model real (Phase 3 of the PA backbone).

---

## Recommendation — the cleanest structure

**Do:**
1. **Trim Settings → Contact Information** to the **login e-mail + verified status** only. Move secondary e-mail / phone / address management entirely to the record. (Removes the biggest duplication.)
2. **Reframe Settings → Profile & Legal Context** copy so it reads as the *legal lens*, not a profile editor: lead with jurisdiction + verification lock; the editable fields are the legal ones (name/DOB when unverified, citizenship, residence). Add a quiet "Full profile → My Profile" link for everything else.
3. **Wire the two-way sync** (profile.html reads `planafter:legal:v1`) so an edit in either place shows in both — this is what makes "change anywhere, reflect everywhere" true instead of a promise.

**Don't:**
- Don't duplicate profile CONTENT (gender, blood type, addresses, hobbies) into Settings — it belongs to the record.
- Don't let Name/DOB be freely editable in two places without the verification lock — the lock is what keeps the legal identity trustworthy.

**Result — the mental model the user gets:**
- "My life details? → **My Profile**."
- "My login, security, billing? → **Settings → Account**."
- "How the app looks and speaks? → **Settings → Platform**."
- The few legal-identity fields appear in Settings *with a reason* (they govern the plan), edit in sync, never diverge.
