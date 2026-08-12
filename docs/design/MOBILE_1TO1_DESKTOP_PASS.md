# Mobile = Desktop 1:1 — Systematic Pass (plan)

**LOCKED PRINCIPLE (Violetka, 2026-06-08):** On mobile the middle column is **byte-for-byte
desktop** — fonts (size/line-height/weight/colour/opacity), icons (size + asset files),
avatars, **buttons incl. Save/arrow + Add buttons**, **cards**, **forms** — same size, look,
opacity, and **vertical spacing**. The ONLY thing that changes is **horizontal**: the side
margin collapses (desktop ~100 → mobile ~20, i.e. a uniform **−80** on the record pages) and
widths flex to fit; internal relations stay 1:1 (e.g. section-title text stays at rail+50,
MORE indented than the values, exactly like desktop). Exceptions: the "+ Add New Entry"
button's side dashed lines shrink with the column; the bespoke mobile dashboard hero; the
`.plan-strip-circle` Take Over strip (intentional mobile layout). **The enemy = the
`_shared.css` mobile "one tier down" shrink map (@media ~lines 16090–16730)** which cuts
fonts/icons/avatars below desktop. Restore each to the desktop value in `_mobile.css`,
scoped `.middle-col .X`.

## Audit method (use this — do NOT eyeball)
1. `preview_resize` desktop (1440). Open all sections. Walk `.middle-col`; store each
   element's computed fingerprint on `el.__d` (fontSize/lineHeight/fontWeight/color/opacity
   + width/height for img/svg + sized components matching
   `/circle|avatar|btn|check|badge|icon|.../`).
2. `preview_resize` 393 (DOM persists, no reload → exact element match). Walk again, diff,
   group deviations.
3. Restore the **shrinks** (mobile < desktop). **Growth** (mobile > desktop) and intentional
   mobile layouts → confirm with Violetka, don't blind-shrink.
4. Re-audit → 0 deviations. Screenshot proof.

## FONTS/ICONS 1:1 — verified across the platform (2026-06-08)
Data-driven audit (desktop↔mobile computed diff) run on **profile, asset, family, vault,
network**. Result: content fonts/icons are now byte-for-byte desktop everywhere. Fixes:
profile.html 7 restores (below); vault.html all 20 `.doc-icon` → 60×60 @left40 (the
`body:has(#page-profile)` rule was broadened to `.middle-col .entry-row .doc-icon`).
asset/family/network = clean (0 content shrinks). pet shares family/network classes (clean).
Only recurring non-content diff = `.plan-strip-circle` (intentional Take Over strip).
REMAINING = structural per-form items (Save gap, +Add positions, field insets) on the OTHER
pages' edit forms — sizes are correct; positions need the canonical per-form pass below.

## DONE & verified (profile.html / My Profile)
- Contact Info read view: section headers icon @40 / text @90 (desktop −80), ⋯ back on-screen.
- Social rows: avatar restored 40px, gap 10, handle font 16, platform 12 → bullet @91 / value @170.
- Contact cancel (×): `::before` hover circle removed for the ANEF form only.
- ANEF Add-Document form: full-bleed padding 30 (was 30/100) for in-section forms.
- 7 shrink-map font/icon restores (`.middle-col`): `.fr-card-name` 14, `.fr-section-title` 16,
  `.task-sub-label`/`.task-sub-value` 12, `.suggestion-priority` 12, `.add-sub-entry span` 16,
  `.task-check svg` 12×12.

## OPEN — decisions needed from Violetka
- GROWTH (mobile bigger than desktop): `data-badge` h 12→16, `add-sub-entry` h 39→50,
  `suggestion-btn` h 15→23. Shrink to desktop, or intentional touch sizing?
- `.plan-strip-circle` Take Over strip — confirm leave bespoke mobile or force desktop.
- Contact social EDIT fields: measured frame @20 / text+label @40 (= edit canon, −80 from
  desktop @121). Confirm correct or specify the exact deviation.

## DONE — Emergency Medical Card mobile reflow (2026-06-08)
`.emc-full-wrap` (Medical Info, people records) was a FIXED 600px that overflowed the
393 viewport by ~208px. FIXED via `_mobile.css` `.middle-col .emc-*` reflow: card +
gradient + banner fill the column; blocks left-align to the card inset (identity/blood
@30, allergy bars @20 full-width, section labels left @30, add-btn @30, contact cards
@20 fit). Verified CLEAN (zero horizontal overflow) across the whole card incl.
medications, medical devices, emergency contacts, primary doctor. Fonts/sizes/vertical
1:1 desktop. (Minor open polish: the `Asthma/Epilepsy` condition pills still read
centered — left-align if Violetka wants, not broken.)

## KNOWN — plan-strip arrow button breaks on non-TakeOver variants (mobile)
The sponsored strip cycles plan variants (Take Over / Add-family / Upgrade / Manage)
via `cyclePlan` → `applyPlanCopy` (_shared.js ~12752) which AUTO-LAYOUTS the arrow
button per label: dash left = labelW+10, circle left = labelW+30, wrap = labelW+90
(the `arrow_button_canonical`). PROBLEM (mobile): both the _shared.css shrink map
(`.plan-strip-dash { left:60 !important }`, ~16336) AND my Take-Over-specific
`_mobile.css` overrides (`.plan-strip-profile .plan-strip-dash { left:82 !important }`,
`.psr-takeover { width:162 }`, circle `right:0`) HARDCODE Take Over's geometry onto
EVERY variant. So Take Over looks right but "Add" (family, short label) gets the circle
stuck far right → big dash↔circle gap. FIX (fresh context): on mobile, stop hardcoding
dash/circle/wrap positions — neutralize the shrink map's left/width and let the JS
auto-layout drive ALL variants (only the SIZE restores — circle 60, svg 9×16, wrap
height 60, pill — should be CSS; positions come from JS per label). Verify all 4 variants
on desktop + mobile.

## TODO — file by file (same audit each)
For EACH: `record-asset.html`, `record-family.html`, `record-pet.html`, `record-network.html`,
`vault.html`, and the rest of `profile.html` (header/hero/tabs not yet audited):
1. Run the desktop↔mobile audit on `.middle-col`. Restore all shrinks via `.middle-col .X`.
2. **Save / arrow buttons** (`arrow_button_canonical`, `.ei-save-btn`): must be the EXACT
   desktop component (white pill "Save —— ›", auto-measured width, dash+circle-arrow, hover
   ±30), right margin 30. Not a shrunk/alt version.
3. **"+ Add" buttons** (`.add-sub-entry`, `.emc-add-entry-btn`, "Add Another Service"): + circle
   anchored at the card-padding (@30 desktop → keep its desktop relation on mobile, NOT @50).
4. **Cards** (summary cards, people cards, doc cards): desktop size/look 1:1, only −80 + width flex.
5. **Forms** (every inline edit/add form: ANEF, ci-edit social/email/address, ownership, etc.):
   fields frame @20 / text+label @40, two-column fits with right @20, Save button as above.
6. Verify FUNCTIONALITY works exactly like desktop (dropdowns, trash, save, ⋯ menus).
7. Re-audit → 0 deviations + screenshot.

Note: Contact-specific rules use `body:has(#page-profile)`; content shrink restores use
`.middle-col` (covers all record pages). Asset record has "People & Contacts", NOT Contact Info.
