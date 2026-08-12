# Post-Loss Support — Master Build Plan
### Визуално · Дизайн · Функционалност · Копи — цялата секция + табовете Care Plan / Memorial / Life Story

Написан 2026-07-30 след анализ на: Empathy (mobile app + web app скрийншоти), PlanAfter Brand Book
Final 2026, съдържателните матрици (26 секции · 200 стъпки · 281 статии, вече в
`_data/postLossContent.js`), спека `docs/spec/POST_LOSS_SUPPORT_v2.md` и дизайн-канона.

---

## 1. Какво взимаме от Empathy — и какво НЕ

| Техен патърн | Решение | Как при нас |
|---|---|---|
| Step row: заглавие + `>` + 📌 pin + ✓ done кръг вдясно НА реда | **Адаптираме** | Действията живеят на самия ред в 600-колоната (виж §2) — никога в дясна колона |
| Дясна rail с Mark as done / Pinned / Assign / Remove (web article) | **Отхвърляме** | Дясната ни зона е AI Assistant-ът. Действията отиват в action strip под заглавието + ⋯ меню (§2) |
| Филтри All Steps (40) · Pinned (22) · Done · Removed | **Взимаме** | Каноничният pill tabs ред (`.profile-tabs`), с броячи |
| Секция = тънка цветна вертикална чертичка + заглавие | **Взимаме като наш** | Това Е нашият `.priority-bar` (3×40, radius 0 3px 3px 0) — вече канон |
| Care Plan = плосък списък от къси action заглавия ("Contact a funeral home") | **Взимаме** | Стъпките ни се пренаписват като глаголни фрази (§6) |
| "Add to your plan" карти с follow-up въпроси в края | **Взимаме** | Персонализация чрез добавяне на цели секции (§5.4) |
| Статия: hero illustration + serif заглавие + Overview + акордеони + Read More | **Взимаме структурата** | Но в нашия визуален език (§3) |
| Library: Featured guides + Browse all topics grid | **Взимаме** | Support & Guidance Browse режимът |
| "A moment for yourself" аудио hero + "Selected picks" карти | **Взимаме идеята** | Emotional Support препоръчани карти с брандови тинтове |
| Плоски абстрактни векторни хора/форми | **Отхвърляме** | Нашият език е реалистично-мек: фотография тип черешов цвят/дървото от Family Tree, облачен фон, стъкло (§3) |
| Care Team хора с лица + "Available 24/7" | **Адаптираме** | При нас това е Talk to a Professional картата + AI асистента — не въвеждаме нов chrome |
| Community feed | **Отхвърляме за сега** | Не е в спека; отбелязано като бъдеща идея |

---

## 2. Отговорът на въпроса „къде са action бутоните, при нас там е AI асистента"

Empathy си позволява дясна колона за действия, защото няма нищо друго там. При нас
колона 4 е на AI асистента и това не се пипа. Каноничното ни решение — на **три нива**:

**A. На step ред (в списък):**
```
[status кръг ○/✓]  Заглавие на стъпката            [📌 ако е pinned]  [⋯]
                    phase line · N articles
```
- Status кръгът вляво = Coloured Liquid-Glass Status Circle (малък, 30×30): празен =
  Pending, зелено стъкло + ✓ = Done. Клик върху него = директно Mark as done (както
  Empathy правят с ✓ кръга си, само че наш атом).
- ⋯ = каноничното Entry Options меню (`.doc-dropdown`, append to body):
  **Mark as done / Pin / Assign to someone / Add a reminder / Remove from my plan**.
- Pin индикаторът е малка икона преди ⋯, видима само когато е pinned (не бутон — бутонът е в ⋯).

**B. На step страница (post-loss-step.html):**
Action strip от glass кръгове 50×50 под заглавието (патърнът от print.html —
Glass Circle Solidifies on Hover): ✓ Done · 📌 Pin · 👤 Assign · ⋯ (Remove, Reminder).
Hover label 12/15 под кръга (design_hover_button_label_canonical).

**C. Assign** = не нов механизъм, а нашият contributor flow + `PA.assignments`
(single source of truth). Assign от стъпка създава assignment запис → показва се в
Card IX, Settings проекциите и при контрибутора. Едно място, пет повърхности.

---

## 3. Визуалният език на секцията (Brand Book, приложен само тук + 3-те таба)

Основата остава платформената: облачен фон + стъклени карти r30 + blur 10. Върху нея:

1. **Тинтирани повърхности** `.brand-surface[data-tint]` — Blush `#F6DADD` = Emotional ·
   Sand `#EADDCB` = Practical · Lavender `#E9E3F6` = Legal & Admin · Sage `#DDE6DA` =
   Memorial/Continuity. Тонът е диагонален wash ПОД стъклото, никога плътен фон под текст.
2. **Медальони** `.brand-medallion` — бял кръг 60 + thin-line икона 24 (Heroicons език).
3. **Фотография вместо плоски вектори** — hero и статийните карти ползват мека реалистична
   фотография (черешов цвят, ръце, светлина — езикът от "Planning for peace of mind" в
   бранд бука и дървото от Family Tree). Split карта: лява половина текст на светъл тинт,
   дясна — снимка. Никакви абстрактни човечета.
4. **Типография — само каноничните стойности:**
   - Секционно заглавие (hero): Source Serif 4 500 24/32 (`.brand-title`)
   - Заглавие на карта: Inter 600 20/24
   - Ред-заглавие (step/статия): Inter 400 16/20 (600 16/20 при hover/active)
   - Label / meta: Inter 400 12/15 @0.5
   - Обяснителен текст: Inter 400 14/17 @0.5
   - Статийно тяло: Inter 400 16/24 `#888888` (`.brand-body` — от бранд бука)
   - Никакви 11px, 14/22, 14/20 — всичко извън тези 6 стойности се маха (Phase 0).
5. **Ритъм** — content-column 100/120 закон, редове на 20, tabs pad 10px под първия пад.
6. **Приоритет/секция маркер** — само каноничният `.priority-bar` (3×40). Без цветни леви бордове.
7. **Empathy цвят за човешките моменти** — `#B62818` (mutед), само за едно изречение, никога заглавия.

---

## 4. Информационна архитектура + страница по страница

```
Post-Loss Support (хъб)
├── Personalized Plan → Care Plan-ът на потребителя (path A: моя загуба / path B: активация)
├── Support & Guidance (directory)   [Guided | Browse]
│   ├── Emotional Support (blush)    → секции → стъпки → статии
│   ├── Practical Support (sand)     → секции → стъпки → статии
│   └── Legal & Admin (lavender)     → секции → стъпки → статии
├── Obituary (creator по PRD-то)
└── Memorial Page (+ create flow)
```

**4.1 post-loss.html — хъбът.** Hero: Serif заглавие + един ред подза főглавие + (при
активна загуба) персонален поздрав "For John" ред. Под него 4 входни карти
(Personalized Plan · Support & Guidance · Obituary · Memorial) — стъклени, с медальон +
тинт по системата. Emotional препоръчана карта "A moment for yourself" стил: split
фото карта. БЕЗ community, БЕЗ care team chrome.

**4.2 post-loss-directory.html — Support & Guidance.** Guided | Browse = каноничните
record-tabs (вече направено). Категорийните филтри = pill-ове върху glass pad (вече
направено — да се верифицира). Browse = трите системни карти (`.pl-system`,
brand-surface) → секции (collapsed) → стъпки (collapsed) → статии. Стъпковите редове
приемат модела от §2A. Guided = wizard: 3 въпроса (кого изгубихте · кога · какво ви
тежи сега) → съставя препоръчан набор от секции → "Add to my plan".

**4.3 post-loss-plan.html — Personalized Plan (Care Plan повърхността).** Заглавие +
progress (Glow Bar канонът). Филтри: All Steps (N) · Pinned (N) · Done · Removed —
pill tabs. Секции с `.priority-bar` маркер в тинта на системата + стъпкови редове
(§2A). В края: "Add to your plan" хоризонтален ред карти — секции, които още не са в
плана (Empathy патърнът), split-фото мини карти. Празно състояние: калм карта +
"Browse Support & Guidance".

**4.4 post-loss-step.html — стъпка.** Hero лента в тинта (пълна ширина на картата,
gradient wash) + breadcrumb "‹ Back to …" + Serif заглавие + phase line. Action strip
(§2B). Тяло: instructions от матрицата (400 16/24 #888), под-стъпки ако има, после
"Related articles" списък и "Add New Entry" (upload / location / notes — канонична
ANEF форма) за да закачиш документ/бележка към стъпката.

**4.5 post-loss-article.html — статия.** Hero: split фото карта (текст/снимка) или
чист тинт wash + GUIDE label (12/15 @0.5 uppercase) + Serif заглавие + мета "3 min
read". Тяло 400 16/24 #888888 в 400px колоната. Акордеони за подзаглавия (канонични
accordion редове + drop-arrow asset swap). В края READ MORE: 2–3 статийни мини карти.
Действия: ако статията е част от стъпка в плана — същият action strip.

**4.6 post-loss-obituary.html** — по PRD-то: wizard (данни от рекорда се
префилват) → преглед → сподели към Memorial. Форма = канонични `.ee-input` атоми.

**4.7 post-loss-memorial.html / -create.html** — Sage тинт. Портрет, години, "In
Memory", tribute стена (post-style карти като Life Story moment картите), snимки от
Album-а на човека. Create = wizard върху каноничната форма.

---

## 5. Функционален модел

**5.1 Състояния на стъпка:** `pending → active → done`, + `removed` (мек, връща се от
Removed филтъра), + `pinned` (ортогонално). Пазим в
`localStorage planafter:carePlan:v1` → по-късно в `PA` state гръбнака:
`{ personId, stepId, status, pinned, assignedTo, reminder, entries[] }`.

**5.2 `pa-has-careplan`** — сетва се при първото добавяне на стъпка/секция за даден
person → Care Plan табът на рекорда му се появява (затваря дупката от Phase 1 на
PLAN_me-family-network). Входни точки: In-Memory попъпа ("Create a Care Plan"),
Guided wizard-а, "Add to my plan" от Browse/статия.

**5.3 Progress** — done/total на плана → Glow Bar; същият процент се показва като
мини-бар на Care Plan таба на рекорда.

**5.4 Персонализация** — Guided въпросите + "Add to your plan" картите добавят/махат
цели секции; стъпка се маха индивидуално през ⋯ → Remove from my plan.

**5.5 Assign** — през `PA.assignments` (§2C). Assign попъп = каноничният
Send-Invitation/contributor модал, с preselect на хората от плана.

---

## 6. Копи система (Brand voice: спокойно, direct "you", кратки изречения, без "!")

1. **Стъпки = глаголни фрази**, 2–5 думи: "Contact a funeral home", "Locate the will",
   "Begin a record of expenses". Никога изречения, никога въпроси.
2. **Секционни интра** = 1 изречение, 14/17 @0.5: "Everything around the service,
   in one place."
3. **Статийно рамкиране**: GUIDE label → Serif заглавие (сетивно, не бюрократично:
   "Planning for peace of mind", не "Funeral Administration Overview") → 1 изречение
   dek → тяло.
4. **Емпатичните редове** — само на човешките моменти (In-Memory попъп, hero на личен
   план, Memorial): 1 изречение в `#B62818`, после веднага полезното. Никакво
   съжаление-театър в стъпките/статиите.
5. **Hub подзаглавие**: "You don't have to navigate this alone." (вече одобрено).
6. **BG→EN**: Practical и Legal матриците са на български — превеждат се при
   програмирането на step/article страниците (отворено решение — виж §8.3).

---

## 7. Фази на билда

**Phase 0 — Канонизация на построеното (веднага, малка):**
`.pl-*` шрифтове/отстояния → 6-те канонични стойности (маха 11/14, 14/22, 14/20…);
верификация на tabs + filter pad в браузъра; step редовете получават status кръг + ⋯
меню (§2A) вместо само chevron.

**Phase 1 — Personalized Plan страницата** (§4.3): филтри, секции с priority-bar,
step redове, състояния + localStorage, progress, Add to your plan карти, празно
състояние. Това е най-голямата единична стойност.

**Phase 2 — Step + Article страниците** (§4.4–4.5): hero, action strip, тела от
матрицата, related articles, READ MORE. Care Plan табът на рекорда (`pa-has-careplan`
+ съдържание = проекция на плана за този човек).

**Phase 3 — Хъбът + Guided** (§4.1, 4.2 Guided wizard): split-фото карти, входните 4
карти, Guided въпросите.

**Phase 4 — Memorial + Obituary** (§4.6–4.7): sage повърхността, tribute стената,
obituary wizard по PRD.

**Phase 5 — Life Story табът** — по `docs/product/feature-specs/life-story-v2.md`
(Life Fact модел + brand surfaces; чака одобрение на tint mapping-а).

**Phase 6 — Mobile pass 1:1** за всичко от 0–5 (desktop − 80, шрифтове 1:1).

---

## 8. Решения, които чакат Violetka

1. **Step ред действията** (§2A) — потвърждение на модела status-кръг + ⋯ меню.
2. **Фотографски асети** — откъде: имаш ли брандови снимки (Drive), или генерираме
   placeholder-и в стила черешов цвят/ръце/светлина до финалните?
3. **Език** — превеждам ли Practical/Legal матриците на английски при билда, или
   остават BG до финално копи?
4. **Guided wizard въпросите** — одобрение на трите въпроса (§4.2).
5. **Life Story tint mapping** (life-story-v2 §8.2) — Reflection=Blush, Dream=Sand?
6. **Filter полосата** — Empathy имат и Removed; държим ли Removed като 4-ти филтър?
