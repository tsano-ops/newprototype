# Loading States — Platform Loading Language

**What:** One loading language for the whole platform: a signature spinner ("particle orbit" — the AI orb's particle field condensed into a glyph), skeletons for content loading, a section spinner for unknown shapes, and a glass modal + button state for blocking actions.

**Why:** Requested by Georgi (chat, 2026-07-07): pages need loading feedback for DB fetches (0.5–3s), and actions like Save need a blocking wait treatment. Requirement from Violetka: the spinner must be emblematic — visually related to the AI particles/video, not a generic ring.

**Date:** 2026-07-07
**Status:** 🔄 DIRECTION CHANGED (2026-07-07 evening): **THE CURRENT** — Violetka rejected the tiny-particle Swarm showcase, the №1–15 gallery, Disney/Pixar tens and the comet sizing ("тези не ми харесват") and locked the direction from the emblem work: **BIG glass drops lead, small AND medium companions flow with them, one direction, never orbiting; GREY glass is the base (подложката), brand tints only where context means something.** Removed sections replaced by: **★★ The current ten** (C1–C10 candidates, `.lab-cur[data-current]`), **★ Brand colours** (tint vars `--tint/--tglow/--tsh`, classes `.tint-navy/.tint-peri/.tint-green/.tint-orange` — navy=AI, periwinkle=media, green=success, orange=waiting), and the practical surfaces (sizing XL/L/M/S, section spinner, Save modal, button state) now run on the new system spinner **`.pa-cur`** (`paCurInit()`, counts scale: XL 3/7/14 · L 3/6/12 · M 2/4/9 · S 1/3/5 big/med/small). Awaiting: Violetka's pick from C1–C10.

~~Superseded:~~ **№15 Universe v3 — THE SWARM** (Violetka: "сиво, не синьо; множество точки, като AI-а"). A murmuration of tiny **GREY** glass particles — white specular, neutral `rgba(148,156,168,0.6)` body, **no blue anywhere** (v2's periwinkle tints and blue halo dropped). Each particle: own orbit speed (2.5–7 s), phase, ~18% counter-rotating, soft twinkle; radius center-dense. Deterministic pseudo-random seeding — identical field every load. Count scales with size: **XL 150 · L 110 · M 60 · S 24**. Built by `labInit()` swarm branch (`.lab-swarm[data-swarm]`), showcase in the ★★ section of `loading.html` (XL / L / navy — on navy it IS the AI particle video, in glass). One leg of the **Universe Language** — same family as the AI orb particles and the Life Story helix (`life-story-universe.html`, spec in GLASS_ORB_LANGUAGE.md). Remaining: Georgi's sign-off, then promotion to `_shared.css`/`_shared.js`.
**Live demo:** `html-prototype/loading.html` (mirrored to PlanAfter-Prototype, both servers). All system CSS is in that page's `<style>` block with final class names — approval = copy the marked block into `_shared.css` / the `paActionLoading` object into `_shared.js`.

---

## 0. Ten animation variants (2026-07-07 — AWAITING PICK)

Violetka rejected the six mixed-form proposals and asked for **10 different ANIMATIONS of this spinner** — same liquid-glass material (glass beads + center glass sphere) in all ten, so the pick is purely about motion. Gallery live in section 1 of `loading.html` (`.lab-*` classes, beads built by `labInit()`):

| № | Name | Motion |
|---|---|---|
| 1 | Orbit | Even, ceremonial rotation (2.4 s) |
| 2 | Glide | Surges then catches its breath (one ease per lap) |
| 3 | Chase | Still dim ring, one bright runner circles it |
| 4 | Ripple | No rotation — an outward wave travels around the ring |
| 5 | Breath | Ring inhales/exhales while drifting slowly |
| 6 | Collapse | Beads fall into the center sphere and burst back out (core pulses) |
| 7 | Bounce | Three beads bounce with soft squash (no ring, no core) |
| 8 | Pulse | Perfectly still ring, a pulse of light+scale circles it |
| 9 | Duet | Two concentric rings turning in opposite directions |
| 10 | Swing | Pendulum — swings ±70° there and back, never a full circle |
| **2 (v2)** | **Glide Cloud** | Violetka pick + revision: №2 kept its glide easing but became a **cloud of 16 varied-size drops with NO center sphere** (fixed `LAB_CLOUD` layout table) |
| 11 | Cloud | The same varied-drop cloud, calm even rotation |
| 12 | Counter Cloud | The cloud split in two halves turning against each other |
| 13 | Jelly | The cloud swims — a travelling radius pulse over a slow drift |
| 14 | Bounce Five | №7 (also liked) grown up: five varied-size drops bouncing |
| 15 | Swirl | Cloud rotation + independent radius wave — organic galaxy |

Shortlist so far (Violetka): №2 Glide Cloud + №7 Bounce. The winner gets the size system below and platform-wide promotion.

**Disney ten (D1–D10, section 1c)** — the 12 principles, hand-drawn grace: D1 Waltz (3 surges per lap, 3/4 time) · D2 Ribbon (follow-through chain) · D3 Curtsy (secondary-action dip) · D4 Pirouette (spin → pose) · D5 Bloom (flower opens/closes) · D6 Carousel (bobbing horses) · D7 Whip (shooting-star crack) · D8 Lullaby (cradle rock) · D9 Cascade (gravity pour) · D10 Finale (counter-running sparkle wave).

**Pixar ten (P1–P10, section 1d)** — physics with personality: P1 Luxo Hop (whole cloud hops, squash on landing) · P2 Boing (elastic overshoot) · P3 Wave Hop (hops travel the ring) · P4 Squash Spin · P5 Popcorn (pop-in with overshoot) · P6 Slingshot (backward anticipation wind-up) · P7 Chain Pop (collision pulse) · P8 Heavy Roll (falls fast, climbs slow) · P9 Tigger Five (exaggerated Bounce Five) · P10 Yo-yo (full lap, then back).

Key shared technique: `labFollow` keyframes (`rotate(var(--a)) → rotate(calc(var(--a) + 360deg))` per bead + stagger + easing) = the follow-through family (D2/D7/D9).

**THE EMBLEM (★ section, top of the page)** — Violetka: "измисли нещо много по-емблематично". Not spinner variations — the brand story animated:
- **E1 · The Clear Line** — the tagline itself: scattered drops (unclear times) pull into a clean line, the line closes into a complete circle (the plan), holds, releases, begins again. 5 s loop, per-drop scatter/line/circle positions via CSS vars, staggered arrival draws the line left-to-right.
- **E2 · Infinity** — legacy: 7 drops flow through a lemniscate (12-waypoint keyframe path), growing at the wide turns, slipping small through the crossing.
- **E3 · Constellation** — family: still drops; a 1px thread of light (SVG path, `pathLength=100`, dashoffset draw) draws the connections between them, holds, releases, draws again. Drops twinkle as the thread reaches them. Everything under "§1 The spinner" documents the comet-orbit candidate's construction (material recipe shared by all ten).

## 0b. Rise ten (2026-07-07 — the upward current, AWAITING PICK)

**v2 (2026-07-07 evening, Violetka: "големите топки се местят и те — наляво-надясно, но нагоре"): the big drops are NOT static anchors — they rise too, swaying ±9px left/right, 11–15s per pass (`labBigRise` + staggered `--bt/--bd`), while small (3.4–5.8s) and medium flow faster. Three speeds of one upward current.** Original v1 (static anchors): Violetka rejected orbiting around big drops: "около големите не се въртят малки — текат в поток НАГОРЕ, като от Empathy; малки И средни размери". New ★★★ gallery at the top of `loading.html`: big glowing glass anchors + a real size mix (60% small 2–3.5px / 40% medium 4.5–7px) streaming upward. Ten currents: R1 Spring (narrow stream past one anchor) · R2 Fountain (spreads as it climbs) · R3 Twin Current (braid between two anchors) · R4 Ember Field (whole field drifts up — pure Empathy) · R5 Ladder (zigzag anchor to anchor) · R6 Breaths (pulsed exhales) · R7 Spiral Column (braided column) · R8 Gathering Up (current feeds INTO the big drop) · R9 Tree of Light (slow wide bloom) · R10 Two Speeds (small fast + medium slow — parallax). Same upward current is the default "Rise" flow on `life-story-universe.html`.

## 0c. Reference pass — 2026 motion languages × the emblems (2026-07-07, ❌ REJECTED same day)

Research pass (Apple Liquid Glass / WWDC25 gel+lensing, Google Material 3 Expressive springs, visionOS-era spatial depth / focus pull, 2026 fluid-predictive trend) applied as 12 emblem variants (4 languages × E1/E2/E3). Violetka: "предните версии ми харесваха повече" — **rejected and removed from `loading.html` the same day** (this note is the only record). Takeaway: no borrowed motion language on top of the emblems.

**Follow-up (same day): "по-предишни версии" — the ORIGINAL drop emblems restored.** What Violetka prefers is the FIRST build of the emblems (14:12, before the swarm conversion): **few LARGE glass drops, quicker rhythm** — E1 nine drops 5–11px / 5s · E2 seven drops / 3.8s · E3 seven still nodes, no ambient dust / 4.2s. Recovered 1:1 from the session transcript and put back in `loading.html` as **"★ The emblem v1 — the original drops (restored)"** (classes `.le1o/.le2o/.le3o`, builder `data-emblem-v1`), sitting ABOVE the swarm versions for side-by-side comparison. Signal for the emblem language: **big legible drops > many tiny particles** when the animation must read as a story.

**Emblem v3 (same day): the FULL CURRENT — size mix.** Violetka: "добави още към тези, като вариант 3." v2 + the Rise rule (small AND medium, never one size): 12 small companions ride beside the big drops + **6 MEDIUM (4.5–6.5px) follow with a soft lag** (follow-through, `--k = p + 1.6` → +0.13s). E2: small wide around the path (`--pf` 0.78–1.22), medium hugging it (0.92–1.08). E3: **two-speed parallax drift** (R10): 10 small fast 4.5–6.5s, 6 medium slow 8.5–11.5s. Same `.lw1/.lw2/.lw3` CSS, builder `data-emblem-v3`. Row "★ The emblem v3" under v2.

**Swarm plays grew to SIX (same day, "много ми харесват"):** S4 · The Wave (a lift+light wave travels the still field left→right, delay follows x) · S5 · The Crossing (two currents pass through one another, `labCrossA/B`) · S6 · The Bloom (one glowing seed → 24 drops bloom into a dome on the golden angle, hold, return; seed dims while the bloom holds its light). All three carry the size mix (60% small / 40% medium). Builder modes `wave/cross/bloom` in the `data-swarmplay` branch.

**Emblem v2 (same day): the swarm WITH big drops in it.** Violetka: "около големите кръгчета от ляво и от дясно летят в СЪЩАТА посока други кръгчета — като рояк, в който има и големи." New row "★ The emblem v2" under v1 (classes `.lw1/.lw2/.lw3`, builder `data-emblem-v2`): the v1 big drops unchanged + small companions (1.5–4px, opacity 0.4–0.85) flying the **same paths, same direction, same rhythm**, offset left/right of the big ones. E1: 16 companions, each bound to a parent big drop (same `--k` delay = flies WITH it; `labStorySw` adds `--ly` so they ride just beside the line, not on it). E2: 14 companions in the same lemniscate stream via `labInfSw` (`--pf` path factor 0.8–1.2 inside/outside, `--oy` ±5px beside the stream, phases spread over the loop). E3: nodes still; 14 companions DRIFT through the sky in one shared direction (`labSatDrift`) — **never orbiting** (respects the §0b rule "около големите не се въртят малки — текат в поток").

## 1. The spinner — `.pa-spin` ("particle orbit")

A **ring of 10 luminous glass beads** on one shared circle, comet-graded from head to tail, turning slowly as a single unit — a complete, satisfying form (Violetka 2026-07-07: "завършен кръг; бавно, не хаотично; стъклени и светещи, не сини"). Direct lineage from the AI FAB orb:

- **A glass sphere at the center** (`.pa-spin::after`, 3em) — transparent body, sharp specular dot, luminous rim, bottom bounce light, soft navy drop shadow. The ring orbits it — a small universe, direct kinship with the Glass Orb Language
- Beads are **REAL GLASS, not blue LEDs** (Violetka: "все още е синьо, не стъклено"): three layered radial gradients — sharp white specular at 32%/26%, bottom bounce light, transparent body with a bright rim at the very edge; only a whisper of periwinkle in the body. **No outer color glow** (the old blue glow washed everything into "blue dots"); instead each bead casts a small navy **drop shadow** (`0 1px 3px rgba(2,11,102,0.25)`) — the shadow is what sells the 3D
- Halo: 133% of diameter, the exact FAB radial stops (0.22 → 0.1 @44% → 0.03 @64% → 0 @80%)
- 10 beads at 36° pitch on one radius (4em): comet grading 1.5em head → 0.38em tail, opacity 1 → 0.38
- ONE motion: the whole ring rotates via a single `.pa-spin-ring` animation, **2.4 s per revolution** — calm, unified, no independent orbits
- **Magic layer** (Violetka: "модерно, вълшебно, стилно"): a conic **light trail** on the bead path, brightest at the comet head, dissolving behind (masked to the ring band, turns with the ring); a **twinkle wave** — brightness pulse 1 → 1.35 traveling around the ring once per revolution (staggered `--tw` delays); the **halo breathes** (scale 1 → 1.06) in the same 2.4 s rhythm. Comet angles are NEGATIVE (0 → −324°) so the tail trails behind the clockwise motion — positive angles put the tail in front (bug caught 2026-07-07)
- Sizes: **XL 120** (full-page first load) · **L 60** (section loading) · **M 40** (modal, default) · **S 20** (inside buttons, no halo)
- Geometry in `em` (font-size = diameter/10) — one number scales everything
- Markup: a single empty `<div class="pa-spin">` — `paSpinInit()` builds the ring + 10 beads
- Reduced motion: the ring stops, beads breathe (opacity pulse)

## 2. Timing rules

| Situation | Treatment |
|---|---|
| < 300 ms | Nothing — no flash |
| Content 300 ms – 3 s | Skeleton (card frames real, content becomes bones) |
| Content, unknown shape | Section spinner L + calm label |
| Action (Save, Send…) | Button spinner S immediately; if blocking or > 800 ms → glass modal |
| Min display | Once shown, ≥ 500 ms — no flicker |
| > 10 s | Label updates honestly ("Still working…") |

## 3. Skeleton — `.pa-skel`

- **THE RULE (Violetka 2026-07-07: "това няма нищо общо с дизайна — веднага приложи истинската дизайн система"): the skeleton IS the real page.** The demo now uses the canonical Essential Info card 1:1 (`.accordion-section` + `.ei-read-mode` + `.ei-avatar-row`/`.ei-fields-block` + `.data-value`/`.data-label` from `_shared.css`). Card frame, accordion header, section copy and **field labels render REAL** (they are known UI); ONLY the data becomes bones: the avatar photo slot (60×60 inside the real 80×80 shadow pad), the name value, the field values. Never invent demo-chrome replicas of platform cards.
- Bones: `rgba(0,0,0,0.06)`, radius = half height; value bone = `.pa-skel-line` (14px) with `margin: 5px 0` to sit on the 24px value line
- ONE shimmer sweep per card (`.pa-skel::after`), not per bone — white 0.5 crest with a **periwinkle prism edge** (`rgba(198,212,255,0.35)` trailing the crest), 1.5s (aiShimmer timing)
- Reduced motion: shimmer off, bones pulse opacity

## 4. Section spinner — `.pa-load-section`

Spinner L centered + label Inter 400 14/20 `rgba(0,0,0,0.5)`, min-height 200. For search results, AI answers, filtered lists — anywhere the incoming shape is unknown.

## 5. Action loading — `.pa-actload` + `.is-loading` button state

- Button: label fades to 0, spinner S (white) takes its place; width never jumps; clicks swallowed
- Modal: canonical popup pad 1:1 (400px, white 0.33, blur 10, 1px #FFF border, radius 30, top gradient 127px) over the light glass overlay (`--card-bg-self` + blur 10). Spinner M + title 600 20/24 + sub 400 14/20 @ 0.5. **No close X while in flight.**
- Success: NOT a solid disc and NOT green (Violetka: "да не е цяло; не зелено — по-светещи и бяло, с бяла чавка") — the ring condenses into **one big luminous glass bead** (same white → periwinkle → blue-rim gradient as the spinner beads, 60px, 1px #FFF border, periwinkle outer glow) with a **white halo breathing out through periwinkle** behind it; it scales in 0.3s, then a **white check draws itself** (stroke-dashoffset, 0.35s ease-out, 0.15s delay, white + periwinkle drop-shadow), and a **sparkle burst** — six micro-beads fly outward and dissolve as the check lands (one pseudo-element, six animated box-shadows, 0.7 s ease-out) → auto-dismiss 1.2 s. No backdrop-filter on the bead — it sits inside the already-filtered popup pad (canonical nested-glass rule)
- JS API (to be promoted to `_shared.js`): `paActionLoading.show({title, sub})` / `.success({title})` / `.hide()`

## Copy tone

Calm, no exclamation marks: "Loading your profile" · "Saving your changes" · "This takes just a moment." · "Saved".

## Open questions

1. Skeleton vs section spinner default for record pages — proposal: skeleton (layout is known there).
2. Should the modal appear for EVERY save, or only > 800 ms? Proposal: button state always, modal only when blocking navigation (Georgi's "2 вида изчакване").
3. Error state of the action modal (save failed) — red attention treatment exists (`.unsaved-popup` + attention icon); wire as `.error()` in the same API?

*After approval: move the marked CSS block into `_shared.css`, `paActionLoading` into `_shared.js`, add "Loading Language" to CLAUDE.md Known Design Patterns + DESIGN_SYSTEM_LIVE.md.*

## 0d. CONDENSATION — loading native to the PLATFORM ground (2026-07-07)

Violetka: "трябва ми идея за лодинг, който върви оригинално на фона на платформата." On the light platform glass the particles are not stars — they are **DEW**. Loading = the glass clearing: fine condensation appears scattered (unclear times) → the drops run together into **the clear line** → the line closes into the complete plan → content arrives. E1, born for light.

**The dew drop** (light-ground particle variant): transparent body, bright specular, white bounce light — and a soft **dark under-shadow** (`0 2px 4px rgba(40,50,70,0.28)` + `0 6px 10px rgba(40,50,70,0.12)`) that makes it read on the pale ground like a real water drop on glass.

Three real contexts, live in `loading-onplatform.html` (mirrored): **1) Full-page first load** — the whole story on the real bg-layer, calm label "Preparing your plan" fades in only when the line forms; **2) Section/card** — a quiet comet-graded **dew ring** turning on the canonical glass card; **3) Small** — the same ring at 24px inside the black Save pill (white beads). Calm/Alive/Swift pace via `--mspd`.

## ✅ VIOLETKA'S PICK (2026-07-07, end of session): THE EMBLEM v3 + THE SWARM EMBLEMS

"Ето тези ми харесват" — the chosen direction is the **★ Emblem v3 — the full current (size mix)** section (E1/E2/E3 v3: big drops lead, small companions ride beside them, MEDIUM ones follow with a soft follow-through lag; constellation gets the two-speed parallax sky) **together with** the original ★ swarm emblems (E1 The Clear Line · E2 Infinity · E3 Constellation). Both live in `loading.html` (copies in repo + PlanAfter-Prototype verified in sync).

Next steps when confirmed: 1) E1 v3 becomes the full-page first-load; 2) adapt the v3 current to the light platform ground using the Condensation dew-drop optics (§0d); 3) size system XL/L/M/S + promotion to `_shared.css`/`_shared.js` for Georgi's integration.

## 0e. THE TWELVE — every chosen story as a loading state on real screens (2026-07-07)

`loading-real-screens.html` (mirrored): all 12 picked stories (E1/E2/E3 v3, E1/E2/E3 swarm, S1–S6) rendered as working LOADING states on the real platform ground with dew optics — full-page first load (real My Profile chrome behind a light veil, "Preparing your plan") + section/card load, chip-switchable. Proposed placement map: E1v3 = full-page hero load · E2v3 = Legacy/Letters · E3v3 = Family & Network · E1 = onboarding minimal · E2 = Legacy Mode · E3 = person connections/sharing · S1 = wizards · S2 = save/export · S3 = sync/invitations · S4 = list refresh/analytics · S5 = transfers/imports · S6 = AI answers.

## ✅ PICK ADDENDUM (2026-07-07): S2 · THE GATHERING confirmed + richer v3 counts

Violetka explicitly confirmed **S2 · The Gathering** ("The scattered field breathes into one glowing heart, holds, and lets go") as part of the chosen set — placement: **saving / assembling a document / export**, and the natural motion for the Saved modal (the field gathers into the glass bead, the white check draws).

The three **Emblem v3** loaders got richer counts on her request ("с още топчета"), now canonical in `loading-real-screens.html`: **E1 v3 = 14 big + 24 small + 10 medium (48)** · **E2 v3 = 38 on the lemniscate (10 big leading / 16 medium hugging / 12 small wide)** · **E3 v3 = 64-drop two-speed sky + 5 glowing nodes**.

## ✅ APPROVED (2026-07-07): SKELETON — the real Essential Info card

Violetka approved the upgraded §3 skeleton ("това го одобрих"): the REAL design system, 1:1 — the canonical Essential Info card from the record page (accordion, ei-read-mode, data-value/data-label, canonical avatar pad). Card frame, header and field LABELS render real because they are known UI; only the DATA becomes bones (avatar, name, values). One shimmer sweep per card, 1.5 s. This is the canonical content-loading pattern for all record pages.
