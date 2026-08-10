# Share / Task Grant Flow v4 — staged, canonical (2026-08-04)

Synthesis of: locked Card X spec (2026-05-11), EPICS v2 (Jul 2026), Accounts/Roles Matrix (+ADDITIONS 2026-07-17),
0_system_philosophy v3, Violetka's corrections 2026-08-04. Google-Drive concept applied: **the person row is the
unit of control**; the form reveals itself stage by stage — nothing below is visible before its input above exists.

## The one canonical flow, three entry points
1. Record header **Share** → scope preset = whole record.
2. Card VIII **Add New Role** / Card X **Add New Share** → scope chosen in form.
3. Any entry/milestone **⋯ → Share** → scope preset = that object (chip shown), form opens in canonical popup pad.
The ⋯ menus NEVER invent forms. One write → every surface (Shared With, Roles & Access, Tasks & Reminders,
directory badges, Key People, Settings, invitee dashboard).

## Stage 1 — Who
- Searchable picker (My Family + My Network, A–Z, Create New last). Field STAYS visible → multiple recipients stack
  as Expanded Linked Summary Cards in order added.
- Under each card: **"Invitation to:" e-mail row** — primary e-mail preselected; if the person has more, tap to
  choose; if none, inline field appears and the typed address is **saved into the person record instantly**
  (single source of truth). EPICS gap resolved by Violetka: invite address = primary by default, changeable.

## Stage 2 — What they can do (reveals after first recipient)
Radios, plain language + explainer line (model term in description):
- **View Only** (Read-Only, orange) — typical Beneficiary.
- **Contribute** (Contributor Suggestive, blue) — picking it reveals **"What should they help with?"** text field
  (task description). Window auto-limited (default 15 days), suggestion-only, no download.
- **Activate & Release** (Release Task, green) — Executor duty; reveals **"Specific Task"** field.

## Stage 3 — To what (reveals after capability)
Full Record Access master + tri-state tree (card → entries cascade; child uncheck → parent partial).
Pre-scoped entry points show the chip "Sharing: X" — the tree widens the grant, never required.

## Stage 4 — When (reveals after scope/chip)
- **Immediately** — opens on acceptance.
- **On a Specific Date** — date picker appears (D/M/Y).
- **Post-Mortem** — after plan activation.
- **On a Specific Event** — reveals **Event Description** + **Choose Executor** (info tooltip). Choosing an
  executor here CREATES/EXTENDS that person's Release-Task grant: they get the confirm-event task in THEIR
  dashboard (Plans Shared With Me) + e-mail. If the plan has no Executor yet, this is how one gets born.
- No user-set expiration field (removed 2026-08-04). The Contributor 15-day window is a system default shown in
  status lines ("Access Pending · Expires in 15 days"), not a form input.

## Stage 5 — Notes → live summary → Send Invitation
- Summary line (Everplans pattern): "{N items | Everything | 'X' only} · {capability} · opens {when}".
- **Send Invitation**: one grant per recipient (same capability/scope/timing), invitation.status=pending with the
  chosen e-mail; toast summarizing who/level/scope/timing; link valid 7 days, resend rate-limited.
- Instantly visible in: Card X row (status line), Card VIII, person record grantee card, badges, Key People,
  Settings roster, Tasks & Reminders (if task attached), invitee's Plans Shared With Me.

## Scenarios (tested against model)
1. **Wedding letter**: ⋯ Share on WeddingVows.pdf → Emma (primary e-mail) → View Only → chip scope → On Event
   "Emma's wedding day" → Choose Executor: John → Send. Emma: pending Beneficiary of 1 entry; John: Executor with
   confirm-event task. Emma can later request unlock; John approves. ✓
2. **Attorney fills the deed**: record Share → Mark Davis → Contribute "Check when the deed expires" → Ownership
   card scope → Immediately → Send. Mark: Contributor, 15-day window, suggestion-only. ✓
3. **Husband executor**: Card VIII Add New Role → John → Activate & Release "Report when the time comes" → Full
   plan → Post-Mortem → Send. John: Executor; accept requires Evrotrust. ✓
4. **Grandmother, no e-mail**: pick Jane → no e-mail → inline field → typed address saved to Jane's record + used
   for invite. ✓
5. **Two kids at once**: pick Emma, pick Liam (both stack) → View Only → Letters scope → Post-Mortem → Send →
   two grants, two invitations, one form pass. ✓
