# Surface & Component Inventory — "what breaks if I change this"

**The problem you named:** we have different surface TYPES (pads, cards, pages) but also **many pages that share the same type**. Change a shared type and you touch every page using it — often without realizing. This doc is the map: every surface type, its **blast radius** (how many pages), the **canary pages** to re-check, and the protocol so a change never breaks something silently.

Measured across the 40 prototype pages on 2026-07-09 (`grep -l` per class).

---

## Blast-radius tiers

### 🔴 Tier 1 — Platform chrome (35–40 pages) — change touches ALMOST EVERYTHING
| Type | Class | Pages | Lives in |
|---|---|---|---|
| Plan strip | `.plan-strip` | **40** | every page's sidebar |
| AI card (wide + col4) | `.ai-card` / `.ai-card-col4` | **39** | every inner page |
| Sidebar surface | `.sidebar-surface` | **38** | every page's nav |
| Dropdown pad | `.doc-dropdown` | **38** | every menu everywhere |

**Rule:** a Tier-1 change is a PLATFORM change. Re-verify on **all 5 canary pages** (below), desktop + mobile, before committing. Never assume "I'm only editing Settings" — if the class is Tier 1, you're editing 40 pages.

### 🟠 Tier 2 — Record / section surfaces (7–11 pages)
| Type | Class | Pages | Used by |
|---|---|---|---|
| Dashboard card | `.dashboard-card` | 10 | index, assets, goals, health, legacy, will, post-loss, contribute, mobile-dash |
| Vault header | `.vault-header` | 10 | records + settings (Account Health) |
| Accordion section | `.accordion-section` | 9 | profile, records, settings |
| Profile header card | `.profile-header-card` | 9 | every record page |
| Field pad | `.ee-pad` | 8 | profile, all 4 record types, settings, contribute |
| Person row | `.family-member-row` | 7 | family, network, records, settings roster |
| Summary card | `.ee-person-card` | 7 | record summaries |
| KYC flow card | `.kyc-flow-card` | 7 | profile verify + settings flow screens |
| Popup | `.unsaved-popup` | 11 | every destructive/confirm action |

**Rule:** a Tier-2 change → verify on **the class's home record page + one dashboard page** (e.g. change `.ee-pad` → check profile.html + record-asset.html + settings.html).

### 🟢 Tier 3 — Local (1–2 pages) — safe to change in isolation
| Type | Class | Pages |
|---|---|---|
| Settings list row | `.set-listrow` | **1** (settings only) |
| Settings flow engine | `.set-flow-section` | 1 (settings) |
| Invoice chrome | `.inv-page` | 1 (invoice) |

**Rule:** Tier-3 change = local. Verify that one page. No platform risk.

---

## The 5 canary pages (re-check these after any Tier-1 change)
Between them they exercise every shared surface. If these 5 pass, the platform is safe.
1. **index.html** — dashboard chrome (dashboard-card, sidebar, ai-card, plan-strip)
2. **profile.html** — record chrome + fields (accordion, ee-pad, ee-input, family-member-row, kyc-flow)
3. **settings.html** — accordion + fields + set-listrow + flow screens + all button families
4. **assets.html** — dashboard-card variants + analytics + net-worth
5. **family.html** — family-member-row + summary cards + tree

Desktop (1280+) AND mobile (390) for each.

---

## Regression fingerprint — how to be SURE nothing shifted
Paste this in the browser console on a page BEFORE a change, save the output, then again AFTER. **Any line that differs = a regression to investigate.** It measures the canonical metrics of every shared surface present on the page.

```js
(function(){
  function m(sel, props){ var el=document.querySelector(sel); if(!el||el.offsetHeight===0) return sel+': —';
    var c=getComputedStyle(el), r=el.getBoundingClientRect(), o=[];
    props.forEach(function(p){
      if(p==='w') o.push('w'+Math.round(r.width)); else if(p==='h') o.push('h'+Math.round(r.height));
      else if(p==='font') o.push(c.fontWeight+'/'+c.fontSize+'/'+c.lineHeight);
      else o.push(p+':'+c[p]); });
    return sel+': '+o.join(' '); }
  return [
    m('.plan-strip',['h','w']),
    m('.sidebar-surface',['w','borderRadius']),
    m('.ai-card-col4',['w','h']),
    m('.dashboard-card',['borderRadius','padding']),
    m('.accordion-section',['borderRadius']),
    m('.accordion-title',['font']),
    m('.section-desc',['font','opacity']),
    m('.ee-pad',['h','padding','borderColor']),
    m('.ee-pad-val',['font']),
    m('.data-value',['font']),
    m('.data-label',['font','opacity']),
    m('.ci-edit-input-wrap',['h','padding']),
    m('.ci-edit-label',['font','opacity']),
    m('.ee-input-wrap',['h','padding']),
    m('.set-listrow-title',['font']),
    m('.family-name',['font']),
    m('.ei-save-btn-wrap',['w','h'])
  ].join('\n');
})();
```

Run at desktop AND 390px. Fingerprint the 5 canary pages → 10 snapshots. A shared-surface change that shifts a metric shows up as a diff line — you catch it in seconds instead of discovering it three screenshots later.

---

## Change protocol (every CSS/component edit)
1. **Identify the class's tier** (table above) → know your blast radius BEFORE editing.
2. Tier 1 → fingerprint all 5 canary pages first (baseline).
3. Make the change.
4. Fingerprint again → diff. Investigate every changed line.
5. Prefer a **new modifier class** (`.ee-pad--asset`) over editing a shared base rule when the change is context-specific — this shrinks blast radius to zero for everyone else.
6. Both copies (PlanAfter-Prototype 8100 + html-prototype repo) — `diff -q`.

**The rule that prevents surprises:** if a change is meant for ONE surface but the class is shared (Tier 1/2), DON'T edit the base — add a modifier. Editing a shared base to fix one page is the #1 cause of "I fixed X and Y broke."
