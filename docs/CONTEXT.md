# PlanAfter — Master Context

_Last updated: 2026-03-24_
_Source of truth: PlanAfter EPICS March 2026, A Data Pro Meeting Minutes, CEO direction_

---

## What is PlanAfter?

PlanAfter is a secure, AI-guided life and legacy planning platform. It helps individuals, families, and organizations proactively prepare for life events, loss, and digital legacy — combining emotional intelligence with practical tools and compliance with international standards.

**Category:** Life continuity planning
**Positioning line:** "PlanAfter is the clear line through unclear times"

## The Problem

- 60% of adults lack wills
- Families spend ~500 hours administering estates after a death
- 70% of wealth is lost in intergenerational transfer
- $140B+ in Bitcoin estimated lost due to inaccessible wallets
- Digital assets (crypto, social media, passwords) routinely vanish after death
- Grief moments define how families remember institutions forever

## Mission

Turn end-of-life and legacy planning into a meaningful, empowering, and compassionate journey. Support the whole life arc — before, during, and after the toughest chapters.

## Vision

Become the best platform in the world for life organization, planning, and legacy — helping people and families organize their lives, documents, assets, relationships, and emotional legacy, while supporting them through the hardest moments with legal, administrative, and emotional help.

## Dual Structure

| Entity | Type | Purpose |
|--------|------|---------|
| **PlanAfter Digital Platform** | For-profit tech company | Platform for individuals, families, employers, insurers, banks, partners |
| **PlanAfter Foundation** | Non-profit | Awareness, education, research, partnerships for end-of-life improvement |

## Legal Entity

- **Name:** "ПланАфтър" ДПК (PlanAfter DPK)
- **Headquarters:** Sofia, Bulgaria, bul. Simeonovsko Shosse 198
- **EIK:** 208188321
- **CEO:** Violetka Valentinova Minkova-Alexieva
- **Related entity:** "Послепис" ЕООД (Postscript EOOD), EIK 205793952

## Core Principles

1. **Care** — treat as deeply human experience
2. **Clarity** — plain language, calm, step-by-step
3. **Responsibility** — security/ethics/data protection built-in from start
4. **Collaboration** — legal/financial/medical/tech/user experts
5. **Integrity** — transparent, measure by people outcomes not metrics

---

## Brand Voice

**Tone:** Calm, direct, short sentences, plain words, verbs over adjectives
**Rules:**
- No exclamation marks in product copy
- Direct "you" language
- Short-to-medium sentences
- Plain words over jargon

**Key Lexicon:** Plan, map, vault, workspace, roles (Plan Owner, executor, beneficiaries, contributors), clarity, structure, guidance, calm

**Signature Patterns:**
- Now/Next/After structure
- Human + Metric pairing (e.g., "70% of wealth lost" + "families remember how you act")
- "So that..." outcome connections
- "When X, we Y" headlines

**Notable phrases:**
- "Clarity is a form of care"
- "Not another folder. A living plan."
- "Make inheritance a feature, not a failure point"

---

## Target Users

### Primary (B2C)
- **PlanOwners:** Individuals creating and maintaining plans (self-paid or sponsored)
- **Ages:** 35-65 primarily, triggered by life events (parent's death, health scare, birth of child, marriage/divorce)
- **Segments:** Complex estate owners, high digital asset holders, privacy-conscious users, same-sex couples, pet owners, terminally ill, crypto holders

### Secondary (Invited Roles)
- **Executors:** Designated to manage and execute the plan after death
- **Contributors:** Temporary helpers for specific tasks (document uploads, info gathering)
- **Beneficiaries:** Designated to receive content after triggering events

### B2B2C Institutional Partners
- Life & health insurers
- Banks & private wealth institutions
- Employee benefit providers & corporates
- Pension funds & retirement providers
- Law firms & legal consultants
- Crypto platforms & digital wallets

---

## Team & Financials

Team structure, equity, investors, salaries, runway, and budget figures are kept in private internal documents — not in this repository.

---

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
| Payments | Stripe (planned) |
| AI | On-premise Qwen-class LLM (planned) |

**Note:** A Data Pro proposed alternative stack (Python microservices, NextJS, Kubernetes). Decision pending. Current codebase is NestJS/TypeScript.

---

## Key Docs Reference

| Document | Path | Status |
|----------|------|--------|
| Product Roadmap (30 Epics) | `docs/product/roadmap.md` | Source of truth |
| Pricing & Revenue | `docs/product/pricing.md` | Draft — needs analysis |
| User Roles & Permissions | `docs/product/users-and-roles.md` | Source of truth |
| Dashboard UI Spec | `docs/product/dashboard-spec.md` | Source of truth |
| Design System | `docs/design/design-system.md` | Source of truth (XD prototypes) |
| Team & Partners | `docs/business/team.md` | Source of truth |
| Competitive Landscape | `docs/business/competitive-landscape.md` | Research complete |
| Architecture Decisions | `docs/technical/architecture-decisions.md` | Source of truth |
| Partnerships | `docs/business/partnerships.md` | Draft — needs improvement |
