# Glass Orb Language — Platform-Wide Memory Visualization Concept

> **DESIGN STUDIO (2026-07-07, Violetka: "бъди екип от дизайнери — уникални дизайни, варианти за всичко").**
> Six complete concept languages, built by a parallel design team, live in **`design-studio.html`** (fragments in `html-prototype/studio/`). One material (the grey glass particle), six souls — each shows its LOADING + LIFE STORY motif + HERO field:
> **Míra · Observatory** (celestial mechanics: comet loading, constellation life, meteor hero) · **Jonas · Metronome** (Swiss precision: dot-grid rhythm, ruler timeline, marching field) · **Aiko · Breath** (zen: one drop + ripples, a single line with breathing moments, sparse mist) · **Teo · Seeds** (organic: dandelion loading, growing stem that releases seeds, night wind meadow) · **Élodie · Atelier** (jewelry: pearls sliding a thread, necklace life, glinting gems) · **Ravi · Pulse** (living signal: pulse-through-dots loading, EKG life-line, fireflies drifting into synchrony).
> Global Calm/Alive/Swift pace switch (--mspd). AWAITING VIOLETKA'S PICK — the chosen soul becomes the platform's motion identity.

> **UPDATE 2026-07-07 — THE UNIVERSE LANGUAGE (Violetka's chosen direction).**
> One motion language now spans three surfaces, all built from the same glass drop:
>
> | Surface | Form | Where |
> |---|---|---|
> | **AI Assistant** | Navy orb + particle video (existing FAB) | All AI contexts |
> | **Loading** | **№15 Universe v3 — the Swarm**: a murmuration of 110–150 tiny GREY glass particles (white specular, neutral body, NO blue), each on its own orbit speed/direction/phase, softly twinkling | `loading.html` ★★ section; system `.pa-spin` after promotion |
> | **Life Story** | **THE PATH (v2 redesign, 2026-07-07** — Violetka rejected the helix: "няма логика; осмисли я и ѝ вдъхни живот"**)**: a life is a winding luminous path (E1 The Clear Line) through the field of unwritten days; **moments = where the dust GATHERED** (S2 — dust keeps falling into each entry); **family moments grow constellation threads** to their people (E3); at "Today" the path flows into an **infinity loop** (E2) where the legacy people (Emma, Michael, Lily) glow and the current circles forever; **time itself flows as particles ALONG the path** (S1, CSS `offset-path`), birth → today → legacy. Every element = one of the five loved emblems, each carrying its meaning. | **Working demo: `life-story-universe.html`** |
>
> The rule that binds them: *same glass drop material everywhere; the meaning changes with the arrangement* — a swirl means "working", a helix means "a life", a particle field means "intelligence". Life Story keeps its Timeline view; the Universe is the second, emotional view of the same data (the spec's Helix/Timeline toggle, § 4).
>
> **Extended 2026-07-07 (Violetka, Empathy.com hero reference):**
> 1. **The AMBIENT FIELD** — the swarm is also a *background layer* for any design concept: hundreds of tiny grey glass particles drifting slowly (like the Empathy hero wave). In Life Story it means *the unwritten life*; the **bigger, glowing drops rising out of it are the FILLED entries**, and each entry carries its own **satellite dust** — 6–10 small particles escorting it through the helix (children of the orb, so they travel and fade with its depth). Live: `life-story-universe.html` (220-particle field + glow-pulsing entry orbs + ~157 satellites).
> 2. **TONE-ON-TONE backgrounds** — the same design sits on any shade of the platform grey: lighter (cards, empty states) → platform grey (page loads) → darker (heroes, covers) → night (memorial, legacy) → navy (AI). The particles are grey glass; the darker the ground, the more they glow. Live: tone strip in `loading.html` ★★ section + Light/Dusk/Night switcher on `life-story-universe.html`.
> 3. Particles are **GREY, never blue** — white specular, neutral `rgba(148,156,168,0.6)` body. The blue lives only in the AI navy surface itself.
> 4a. **THE RISE — the current of time** (Violetka 2026-07-07): in Life Story the small circles do NOT orbit the big entries — they **spiral upward** past them (sine sway + rise + fade in below / dissolve above), and the whole ambient field carries the same slow upward current. Time flows through the universe. Three flow modes switchable on `life-story-universe.html`: **Rise** (default) / Orbit / Drift; field has 3 size tiers (70% small crisp / 25% medium / 5% large soft bokeh with blur). **Platform context mock: `life-story-platform.html`** — header, record identity, record tabs (Life Story active), universe as a night card in the 600px column.
> 4b. **THE FIELD IS THE CORE ELEMENT** (Violetka: "основен елемент, с който да играем") — the entire gallery now speaks it: all 35 motion variants converted to swarm style (rings of 18, clouds of 20, size jitter `--dj`, universal soft twinkle `--tw2`, everything ~40% slower). The three emblems became swarm stories: **The Clear Line** (36 particles: chaos → path → circle), **Infinity** (18 flowing through the lemniscate), **Constellation** (7 glowing nodes + 24 ambient dust). Plus three new field plays: **S1 The Path** (particles find the winding way through), **S2 The Gathering** (the field breathes into one glowing heart), **S3 The Bridge** (two shores exchange a stream of light). All in `loading.html`.

**What:** A universal visual language where individual pieces of emotional content (memories, reflections, videos, letters, milestones) are represented as **glass orbs** — spherical, luminous, glassmorphic objects that float, rotate, and respond to touch. The flagship application is the **Life Story DNA Helix**: a person's life rendered as a slowly rotating double helix of orbs.

**Why:** PlanAfter's brand is "the clear line through unclear times." Memories are the most emotionally charged content on the platform — they deserve a presentation layer that feels precious, not administrative. A glass orb says: *this moment is preserved, sealed, and safe*. The DNA metaphor says: *these moments are what you are made of*. It also solves a hard spec requirement elegantly (see § Life Story DNA below).

**Date:** 2026-07-07
**Status:** 🟡 CONCEPT — NOT LOCKED. Nothing here enters DESIGN_SYSTEM_LIVE.md or CLAUDE.md until Violetka approves. No XD source exists yet; this document is the proposal that an XD artboard (or direct prototype build) would be based on.

---

## 1. Why orbs fit the existing design system (not a new invention)

The orb is not a foreign object — it is the **third state of glass** we already have:

| Existing element | Material | What the orb inherits |
|---|---|---|
| Glass card / popup pad | `rgba(255,255,255,0.33)` + `blur(10px)` + `1px solid #FFFFFF` + `0px 10px 30px #00000029` | The shell material |
| Glass circle (sidebar buttons, 60×60) | white 0.33 circle → solidifies on hover | The hover behavior |
| **AI FAB navy orb** (`.ai-fab-circle`, `_shared.css` ~34384) | `#020B66` sphere + 80px radial glow `rgba(74,116,255,0.22→0)` + particle video via `mix-blend-mode: screen` | The glow + living-content technique |
| Glow Bar fill | inset `0px 1px 0px #FFFFFF47` + outer `0px 0px 6px [color]80` | The inner-light treatment |

**Design-system claim:** flat glass = *structure* (cards, panels, chrome). Spherical glass = *content that holds life* (a memory, a message, a moment). The platform already has one sphere — the AI orb — and it is already the most "alive" element on screen. The orb language generalizes it.

---

## 2. The canonical Orb atom

### 2.1 Layer anatomy (5 layers, inside-out)

```
.orb                        ← positioning container (size = diameter)
├── .orb-glow               ← radial halo behind, 133% of diameter (matches FAB ratio 80/60)
├── .orb-core               ← the sphere itself (media thumbnail OR type color OR glass)
├── .orb-shell              ← glass envelope: highlight + rim
├── .orb-particles          ← optional: shared particle video, screen-blended (Time Capsule, AI)
└── .orb-badge              ← optional: type icon / lock / count, bottom-right
```

### 2.2 Material spec (draft values — from existing tokens)

```css
/* Core — media orb (memory with photo/video poster) */
.orb-core {
    border-radius: 50%;
    overflow: hidden;
    box-shadow: 0px 10px 30px #00000029;              /* canonical card shadow */
    /* content: <img>/<video poster> cover-fit */
}

/* Shell — the "glass ball" illusion over any core */
.orb-shell {
    position: absolute; inset: 0;
    border-radius: 50%;
    border: 1px solid rgba(255,255,255,0.6);
    background:
        /* specular highlight, top-left — what makes it a SPHERE, not a circle */
        radial-gradient(circle at 30% 25%,
            rgba(255,255,255,0.55) 0%,
            rgba(255,255,255,0.12) 28%,
            rgba(255,255,255,0) 45%),
        /* bottom inner shadow — weight */
        radial-gradient(circle at 50% 115%,
            rgba(0,0,0,0.18) 0%, rgba(0,0,0,0) 45%);
    box-shadow: inset 0px 1px 0px rgba(255,255,255,0.47);  /* Glow Bar inner light */
    pointer-events: none;
}

/* Empty / glass-only orb (no media yet) */
.orb-core.is-glass {
    background: rgba(255,255,255,0.33);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
    border: 1px solid #FFFFFF;
}

/* Glow — behind, colored by orb type */
.orb-glow {
    position: absolute;
    width: 133%; height: 133%;
    left: -16.5%; top: -16.5%;
    border-radius: 50%;
    background: radial-gradient(circle at center,
        var(--orb-glow-color, rgba(74,116,255,0.22)) 0%,
        rgba(74,116,255,0.1) 44%,
        rgba(74,116,255,0.03) 64%,
        transparent 80%);            /* exact FAB gradient stops */
}
```

### 2.3 Size scale (mirrors the avatar scale)

| Size | Diameter | Use |
|---|---|---|
| XS | 40 | inline dots in lists, timeline minimap |
| S | 60 | helix far-depth orbs, mobile helix |
| M | 80 | helix mid-depth, memorial field |
| L | 120 | helix front/focused orb, dashboard feature orb |
| XL | 180 | hero orb (Year in Review cover, Time Capsule reveal) |

All wrapped `calc(Xpx * var(--s))` per the scaling contract.

### 2.4 Type → color mapping (existing palette ONLY)

| Orb type | Core | Glow color | Badge icon (Heroicons, 1.5px stroke) |
|---|---|---|---|
| Memory / reflection | photo thumbnail or glass | warm white `rgba(255,255,255,0.35)` | sparkles |
| Video memory | video poster + play glyph | periwinkle `rgba(74,116,255,0.22)` | play |
| Voice recording | glass + waveform line | periwinkle | microphone |
| Letter / message | glass + envelope | navy `#020B66` at 15% | envelope |
| Fact / milestone (auto) | solid glass, no media | green `rgba(97,197,83,0.25)` | flag / cake / academic-cap |
| Time Capsule (locked) | frosted glass, content NOT visible | orange `rgba(255,149,0,0.25)` | lock-closed + unlock date |
| Memorial contribution | photo + contributor micro-avatar | warm white | heart |

Rule: **no new colors.** Green #61C553 = verified fact, orange #FF9500 = waiting/locked, navy #020B66 = AI & messages, periwinkle glow = media/life — all already in the system.

### 2.5 States (fully independent, per component pattern)

- **Default** — full spec above, participates in ambient motion.
- **Hover** — motion pauses (whole scene eases to rest, 0.3s ease-out); orb scales ×1.1; shell border → `#FFFFFF` solid; glow opacity ×1.5; hover-label appears below (canonical 12/15 Inter normal, no pill). Cursor: pointer.
- **Focused / Open** — orb travels to front-center, scales toward XL, everything else recedes (opacity → 0.33, the canonical inactive value); entry content opens (see § 5).
- **Locked (Time Capsule)** — frosted core (`blur(10px)` over the media so content is unreadable), lock badge, date label; hover shows "Unlocks 14 Mar 2027"; click gives a gentle refuse-shake (±4px, 0.3s) — no popup, no error red.
- **Empty slot** — dashed 1px `rgba(255,255,255,0.6)` circle with `+` (1px glyph per avatar-plus rule); click = Add Memory.
- **Disabled/archived** — opacity 0.4 (matches tile archived treatment).

All transitions ≥ 0.2s ease-out (platform rule). Chevron/rotation assets: none needed — orbs rotate via transform, which is allowed (the no-rotate rule is for chevron PNGs only).

---

## 3. Motion system — "orbs breathe, never spin at you"

Emotional content demands calm motion. Three canonical motion modes:

### 3.1 Ambient float (default everywhere)
Every idle orb drifts on a personal ellipse: ±6px, period 8–14s (randomized per orb via index-seeded phase, никога синхронно). Plus a slow specular shift — the highlight gradient position eases ±5% — which reads as light moving over glass. This is the "alive but asleep" baseline.

### 3.2 DNA helix rotation (Life Story)
The signature motion. Parametric placement, scroll = time:

```
For orb i on strand s (s = 0 facts, s = 1 reflections):
  y  = i · pitch                      (pitch ≈ 90px between rungs)
  θ  = y / pitch · step + t·ω + s·π   (strands offset by half turn)
  x  = centerX + R · sin(θ)           (R ≈ 210px desktop, 130px mobile)
  z  = cos(θ)                          (−1 … +1)

Depth mapping:
  scale   = 0.55 + 0.45 · (z+1)/2     (S size at back → L at front)
  opacity = 0.33 + 0.67 · (z+1)/2     (back orbs at canonical inactive 0.33)
  blur    = up to 2px at far depth (cheap depth-of-field)
  z-index = round(100 · z)

ω ≈ 2π / 60s  — one full revolution per MINUTE. Ceremonial, not carousel.
```

- **Scroll behavior:** vertical scroll moves along the life axis (birth → today). Scroll ALSO adds a small θ increment, so scrolling gently "winds" the helix — the structure feels physically connected to your hand.
- **Hover:** ω eases to 0 over 0.3s; resumes 1s after pointer leaves.
- **Rungs:** thin 1px `rgba(255,255,255,0.4)` connector lines between the two strands where a fact and a reflection belong to the same moment (e.g. wedding fact ↔ wedding memories). Rungs fade with depth like orbs.

### 3.3 Video-in-glass (the FAB technique, reused 1:1)
The existing AI FAB already solved "living material": a particle video, `mix-blend-mode: screen` (black → transparent), feathered radial mask, positioned at body level. Reuse for:
- **Time Capsule orbs** — faint particles drifting inside the frosted sphere = "something alive is sealed in here."
- **Year in Review hero orb** — XL orb whose core plays a muted highlights montage of the year's photos/videos, screen-blended shimmer over it.
- **Memorial field ambient** — one shared full-viewport particle video behind the orb field (one video element, not per-orb — same performance rule as the FAB).

### 3.4 Reduced motion (non-negotiable)
`prefers-reduced-motion: reduce` → ambient float off, helix rotation off (static ¾ view), videos show poster frames. All content reachable; only motion is removed.

---

## 4. Flagship application — Life Story DNA Helix

**Where:** Life Story tab of every person record (My Profile, Family Member, and reachable from Emotional Legacy / `legacy.html`). Spec: EPICS 5.3 (lines 1143–1172).

**The insight that makes this more than decoration:** spec 5.3 requires — *"Keep fact-based timeline items distinct from reflection entries, while presenting them together as one life story experience."* A double helix IS that requirement, drawn:

- **Strand A — Facts** (auto-generated from Overview: birth, education, career, marriage, relocations). Glass orbs, green-tinted glow, no media. The *structure* of a life.
- **Strand B — Reflections** (memories, guided answers, photos, videos, voice, third-party contributions). Media orbs, warm/periwinkle glow. The *feeling* of a life.
- **Rungs** connect the strands where they touch the same moment. Two distinct systems, one interwoven object — the exact acceptance criterion, rendered literally.

**Layout (desktop, 1920 baseline):** helix lives in the 600px middle column, R ≈ 210px inside it; sidebar 300 and AI panel 300 unchanged — the visualization respects the canonical grid rather than going full-bleed. Year markers (Source Serif 4, right-aligned, opacity 0.5) float at the column edge as fixed-depth labels. Top of tab keeps the canonical record-tabs pill; a segmented toggle **Helix / Timeline** (existing 320×60 segmented-toggle component) switches to a flat chronological list — the accessibility fallback and the power-user view, same data.

**Attribution (spec: "clearly attributed by source"):** contributed orbs carry a 20px micro-avatar of the contributor at the orb's edge (canonical initials fallback). Hover label: "Added by Maria · Dec 2025".

**Empty state:** a person with no reflections shows only the fact strand — a single elegant spiral — plus dashed empty-slot orbs on the reflection strand at each fact's height: *"Add a memory from this time."* The structure itself invites filling. This is the emotional hook of the whole concept: **your facts exist; the platform asks you to add the life between them.**

**Mobile (390px):** helix R = 130px, orb sizes one tier down (S back / M front) — note: this is a *geometry* reduction, fonts stay 1:1 per the mobile rule. Ambient ω halved. Tap = hover+open in one step. Battery guard: rotation pauses when tab not visible (`document.visibilitychange`) and after 60s idle.

---

## 5. Interaction — orb → entry

Click/tap an orb:

1. Scene eases to rest (0.3s); all other orbs → opacity 0.33.
2. Orb travels to front-center and scales to XL (0.4s ease-out) — the orb itself is the transition, no modal "appearing over" it.
3. The **canonical popup pad** (`.unsaved-popup` look: white 0.33, blur 10, 1px #FFFFFF, radius 30, light glass overlay) unfolds beneath/around the orb carrying the entry: title (Source Serif 4), date, attribution, body text, media viewer (photo album strip / video player / audio waveform), and actions (Edit, Share, Archive, Delete — Delete via `showSystemPopup` per the destructive-action pattern; Archive auto-clears Favorite per the mutual-exclusion rule).
4. Close = reverse: pad folds, orb flies home, rotation resumes.

Keyboard: helix is a single tab-stop; ←/→ or ↑/↓ walk orbs chronologically (focused orb behaves as hover), Enter opens, Esc closes. Screen readers get the Timeline list view semantics (`role="list"`), never the canvas.

---

## 6. Everywhere else the orb language applies

One atom, many rooms — same shell, same states, different arrangement:

| Surface | Arrangement | Notes |
|---|---|---|
| **Life Story tab** (flagship) | DNA double helix | § 4 |
| **Year in Review / Time Capsule** (EPICS 6.2.1) | **Orbit ring**: 12 orbs (months) around an XL year-hero orb | Locked capsules frosted + orange glow until unlock date; unlock = frost dissolves (blur 10→0, 1.2s) — the platform's most rewarding moment |
| **Letters & Messages** (6.2.4) | **Constellation shelf**: letters as navy-glow orbs, one per recipient, recipient micro-avatar | Scheduled letters show delivery date; delivered letters gain a soft green ring |
| **Memorial page** (`post-loss-memorial.html`) | **Memory field**: contributed memories drift slowly upward like lanterns, densest at the bottom (recent) | Shared ambient particle video; contributor avatars on orbs; calmest ω on the platform |
| **Family Timeline** (6.2.3, timeline view) | Milestone orbs on generation bands | Fact-orb styling; NOT the tree view — tree stays as locked ftree system |
| **Dashboard** | ONE ambient orb in the right panel surfacing "a memory from this day in 2019" | Strict cap: never more than one ambient orb on the dashboard — scarcity keeps it precious |
| **Ethical Will chapters** (6.2.2) | Chapter-cover orbs in the editor: each chapter = one orb whose core is its lead photo | Export cover art derives from the same orbs |

**Anti-sprawl rule (important):** orbs are ONLY for emotional/legacy content. Assets, tasks, documents, settings, vault files stay in the flat-glass card system. If everything is an orb, nothing is precious. The boundary is: *does this object hold a human moment?* If no → card, not orb.

---

## 7. Technical implementation path

**Recommendation: DOM + CSS transforms, no WebGL.**

- Realistic counts are small (a life ≈ 30–150 orbs; render window of ~25 around the scroll position). One `requestAnimationFrame` loop writes `transform: translate3d(x,y,0) scale(s)`, `opacity`, `z-index` per orb — the same discipline as the FAB, GPU-composited, no layout thrash.
- DOM keeps everything we already own for free: hover states, canonical popup, keyboard focus, screen-reader fallback, existing avatar/initials markup inside orb cores.
- Sphere illusion is pure CSS gradients (§ 2.2) — proven look, zero dependencies. `backdrop-filter` allowed ONLY on the front-most 3–5 orbs (it's the expensive property; far orbs use the static-gradient nested-glass fallback we already standardized for the Chromium isolation bug).
- Videos: never more than **one** playing `<video>` per view (focused orb or shared ambient layer); everything else is poster `<img>`. Exactly the FAB's economy.
- Prototype location: new `html-prototype/life-story.html` (or Life Story tab inside `record.html`), CSS in `_shared.css` under an `/* === ORB LANGUAGE === */` section, logic in `_shared.js` as `window.OrbScene(container, entries, layout)` with layouts: `helix | ring | field | shelf`. State via `window.PA` backbone.
- WebGL/three.js: revisit only if we later want refraction/caustics; not needed to validate the concept and would orphan the accessibility story.

---

## 8. Open questions for Violetka

1. **Наименование:** "Memory Orbs"? "Life Orbs"? Работното име в кода ще е `.orb`.
2. **Първи билд:** Life Story helix (flagship, най-силен ефект) или Time Capsule ring (по-малък обхват, по-бърза печалба)? Препоръка: helix — той дефинира езика.
3. **XD първо или прототип първо?** Тук няма XD източник. Мога да построя `life-story.html` директно по този документ като жив спецификационен прототип (както правим), а XD да догони.
4. **Частиците:** същото видео от AI FAB-а ли ползваме за капсулите/мемориала, или искаш ново, по-меко (по-бавни, по-топли частици)?
5. **Осветлението на сцената:** helix-ът на текущия фонов градиент ли живее, или Life Story получава леко затъмнен фонов вариант (звездно небе усещане), за да светят орбовете повече? Затъмняването би било изключение от системата — изисква изрично решение.

---

*After approval: promote § 2 (Orb atom) + § 3 (motion modes) to DESIGN_SYSTEM_LIVE.md as a locked pattern, add a "Glass Orb Language" entry to CLAUDE.md Known Design Patterns, and log the build in the session-end commit.*
