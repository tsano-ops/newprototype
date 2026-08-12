# Post-Loss Support — Пълна карта: структура · функционалности · преплитания
Съставена 2026-07-30 от: 6.1 Directory PRD (прочетен изцяло) · POST_LOSS_SUPPORT_v2 ·
съдържателните матрици (21 секции · 176 стъпки · 239 статии) · Obituary PRD · живия код.
Целта: дизайнът се налага ВЪРХУ тази карта, не обратно.

---

## 0. Смисълът на секцията (PRD §1–3)

Трети стълб на платформата. **Event-driven паралелна среда**, не под-точка на My Plan.
Два пътя на влизане:

| | Path A — лична загуба | Path B — активация след смъртта на Plan Owner |
|---|---|---|
| Кой | Plan Owner, по всяко време | Executor · Beneficiary · Contributor (role-based) |
| Тригер | маркира човек като Deceased / Loss Planner | активиране на плана + контекстен въпросник от Executor-а |
| Резултат | Personalized Care Plan за НЕГОВАТА загуба | пре-конфигурирана среда на Plan Owner-а, донастроена към реалния контекст |

**Системно правило**: всеки план е **person-based** — закотвен в рекорда на починалия
(оттам: документи, мемориал, роли). Няколко паралелни плана = няколко починали.

---

## 1. Дървото на секцията

```
Post-Loss Support  (сайдбар root → отваря post-loss.html)
│
├─ 1. ГЛАВНА ДИРЕКТОРИЯ  post-loss.html                     [зона по зона в §2]
│
├─ 2. SUPPORT & GUIDANCE  post-loss-directory.html           [§3]
│     ├─ Guided Mode (default)
│     ├─ Browse Mode
│     │    ├─ Emotional Support   (Care/Blush)    6 секции · 18 стъпки · 158 статии
│     │    ├─ Practical Support   (Clarity/Sand)  5 секции · 20 стъпки ·  81 статии (BG!)
│     │    └─ Legal & Admin       (Trust/Lavender)10 секции · 138 стъпки · 0 статии (има instructions)
│     └─ Reassurance layer (само в Browse)
│
├─ 3. СТЪПКА (вътрешна страница / inline expand)             [§4]
├─ 4. СТАТИЯ · МЕДИТАЦИЯ · ВИДЕО (съдържателните атоми)      [§5]
├─ 5. QUICK ACTIONS: Obituary · Memorial                     [§6]
├─ 6. PERSONALIZED PLAN = Care Plan ТАБ в рекорда            [§7]
└─ 7. RESOURCES & LEARNING HUB (долен слой на директорията)  [§2.V]
```

---

## 2. Главната директория (PRD §5–6.3) — 5 зони

**I. Greeting line** — 1 ред, серифен, НЕинтерактивен, без брояч/CTA/икона. 4 състояния:
- няма план → „We're here to help you through this, Sarah."
- активен план → „You're not alone in this, Sarah."
- поканен (Path B) → „[Deceased Name] prepared some things for you."
- Beneficiary → спокоен ориентиращ ред без намек за контрол.

**II. Hero / Loss Planner** — оркестрационната карта. 5 вътрешни зони:
A Identity (за кого е планът, връзка към рекорда) · B Phase + време („Early Days", „5 days
since Jane passed"; фази Immediate 0–72h → Early Days 3–14d → First Weeks 2w–3m → Ongoing 3m+)
· C Progress („3 of 24 steps done" + тих glow бар; вторична информация!) · D Priority preview
(макс 2–3 реда, по релевантност) · E Action area (ЕДИН доминиращ CTA по състояние).
**7 състояния**: Empty („Create Your Personalized Care Plan" + Start →) · Single („Continue
Plan →") · Multiple („View All Plans") · Paused („Resume Setup") · Executor („Continue Support
Plan" + Complete Context) · Beneficiary („See What Was Prepared for You") · Contributor
(„Open Assigned Task").

**II-a. Personalization Flow** (Start → отделен фокусиран екран, Step 1 of 5):
Q1 Who did you lose? (Partner/Child/Parent/Sibling·Friend·Other/Pet → рутиране на съдържание)
→ Q2 Select the specific person (searchable dropdown от рекордите, филтриран по Q1 + inline
Create New → Quick Creation; авто: Life Status=Deceased, Memorial таб се отключва, рекордът се
закотвя) → Q3 Date of death (префил от рекорда; фазово изчисление) → Q4 What happened?
(illness/sudden/still preparing → чувствителност на съдържанието) → Q5 How are you feeling?
(multi-select → баланс practical/emotional/family/browse) → Confirmation („Your Care Plan is
ready." + генерирано резюме + „See Your Plan →").

**III. Active Loss Plans** — динамичен списък (канонични person-pad редове): име, релация,
фаза, urgency. Сортиране: urgent → phase priority → активни → завършени. Клик = **Care Plan
табът на рекорда** (не отделна страница!). Max 3–4 реда без скрол.

**IV. Quick Actions** — Obituary · Memorial. Standalone входове, но същите инструменти са и
стъпки в Care Plan-а, и се отварят от Memorial таба на рекорда. Винаги закотвени в рекорда.

**V. Resources & Learning Hub** — статии, гайдове, **уебинари/видеа**, външни ресурси.
Изследователски слой отвъд структурираните стъпки.

---

## 3. Support & Guidance (PRD §6.5, §6.6)

**Guided Mode (default)**: рамкиращ ред („Right now, many people in your situation feel…")
+ ЕДНА ресурсна карта (заглавие · подзаглавие · read time · Read CTA) + Previous / Skip this /
Next. Никакъв натиск, никакво slideshow усещане.

**Browse Mode**: филтри (loss type ▾ · What I'm feeling ▾ · формат **Read / Listen / Write**)
+ категорийна решетка (секции с броячи, разгъваеми). Броячите са информация, не achievement.

**Reassurance layer** (само Browse): сгъваема карта „What's Being Taken Care Of" — планове,
документи и отговорности са на сигурно; сваля фоновата тревожност.

**Йерархия на съдържанието**: Система → Секция → Стъпка → (статии/атоми под стъпката).
Всяка стъпка може да се разглежда самостоятелно ИЛИ да се добави в Personalized Plan.

---

## 4. Стъпката — атомът с текст И действия (PRD §6.6.3)

**Карта (collapsed)**: статус кръг (Pending → Active при разгъване → Done ръчно) · заглавие
· фазов ред („0–72 hours") · pin/done иконки · ⋯ меню = **Mark as done / Pin / Remove from
plan (архив, най-отдолу, прозрачна) / Assign (→ Contributor/Executor) / Add reminder**.
НИЩО друго на лицето на картата.

**Разгъната (inline, не напуска контекста)** — 3 слоя ПО РЕД:
1. **Описание** (от матрицата; Legal стъпките имат дълги instructions)
2. **Под-стъпки** (по желание; всяка = собствен collapsible ред)
3. **Add New Entry** (накрая, никога преди текста): Location dropdown (Home safe / Lawyer /
   Bank / Cloud→link / Other→specify) + Location details + **Upload/Drag&Drop** (двузонов
   dropzone, формати, 25MB, AES-256 бележка, file row cards с trash+confirm) + Notes + Save.

**Директни action бутони** (дизайн-директива 2026-07-30): стъпка с реално действие носи
бутон(и) право в тялото — напр. „Register the death certificate" → линк към регистъра/ГРАО;
„Notify the employer" → шаблон за писмо. → Нужен е **action registry** по stepId
(label · тип: link/tel/mail/шаблон/вътрешен route · URL) — засега ръчно попълван.

**Преплитания на стъпката**: Assign → `PA.assignments` (Card IX, Settings, contributor flow) ·
Add reminder → Tasks & Reminders · Upload → документ, закачен към рекорда на починалия (Vault
логика) · „Add to my plan" от Browse → `pa-has-careplan` за човека.

---

## 5. Съдържателните атоми (формати Read / Listen / Write + видео)

| Атом | Къде живее | Какво е | Статус на съдържанието |
|---|---|---|---|
| **Статия** (Read) | под стъпка + Resources hub | заглавие · подзаглавие · категория · read time · тагове · тяло · Save/Share/⋯(Add to Care Plan · Mark as read · Report) · Related (fixed bottom, 3, тематични) | 239 теми от матриците; ТЕЛА ОЩЕ НЯМА |
| **Медитация / аудио** (Listen) | Emotional, Guided + Browse филтър | заглавие · продължителност · player („Feeling safe", „Audio Guidance · 8 min") | няма асети; структура по Empathy референцията |
| **Journaling prompt** (Write) | Emotional (Daily Reflection картата) | въпрос + текстово поле + приватност бележка | 1 демо, канонизиран |
| **Видео / уебинар** | Resources & Learning Hub | карта с thumbnail + продължителност | няма асети |
| **Стъпка** | S&G + Care Plan | виж §4 | 176, пълни |

Save на статия → личната библиотека (Grief Support, преди избора на режим).

---

## 6. Obituary & Memorial (PRD §6.4)

**Obituary builder** (guided, не празен редактор): Identity (префил от рекорда!) → Narrative
(4 секции с prompts; Write myself / Guided / по избор AI) → Service info (по избор, editable
later) → Family mentions (privacy: нищо не влиза автоматично) → Donations/Flowers → Publication
(Draft / Private share / Published; НИЩО публично по подразбиране) → Preview & Publish.

**Memorial page**: Hero (портрет, години, remembrance ред; достойнство, не соц. профил) →
Primary actions (Add a Memory · Sign Guest Book · Share · Follow · Add Photos · Donate) →
Obituary/Tribute секция → Guest Book / Memory Wall (модерация: everyone-with-link / invited /
approved; require approval toggle) → Photos & Media (от рекорда, Vault, контрибутори) →
Service info (публично/поканени/скрито) → управление след публикуване (pin, approve, archive…).
Create flow: 7 стъпки (visibility → identity → tribute → participation → service → preview →
publish).

---

## 7. Care Plan табът в рекорда (PRD §6.6.1–6.6.5) — работната повърхност

- Появява се при СЪЗДАДЕН план (`pa-has-careplan`); влиза се от Active Loss Plans, от
  In-Memory попъпа, от S&G „Add to my plan".
- Лейаут по каноничния record патърн: интро текст + utility ред (select/remove/archive +
  **търсачка**) + **3 групови заглавия** (Emotional / Practical / Legal & Admin — като
  profile-heading, НЕ отделни табове) + step картите под тях (автоматично групиране).
- Филтри-проекции: All / Pinned / Done / Removed (Removed = архив на дъното, прозрачни).
- Не е task manager по усещане; min метаданни; всичко се случва inline.

---

## 8. Преплитанията с останалата платформа

| Връзка | Механика |
|---|---|
| **Person record** | планът е закотвен в рекорда: Deceased → Memorial таб; план → Care Plan таб; смъртните полета (dod, място, причина) хранят фазата и Q3; In-Memory попъпът е входна точка |
| **My Family / Network** | Q2 чете/създава рекорди; Quick Creation = каноничната форма; life-status промяната в Essential Info тригерира предложението за план |
| **Tasks & Reminders** | „Add reminder" на стъпка → Card IX напомняне; стъпките НЕ са tasks, но напомнянията са общи |
| **Assignments** | „Assign" → `PA.assignments` запис → вижда се в Card IX, Settings проекциите и при контрибутора (одобрение-базирано) |
| **Vault / Documents** | Add New Entry файловете стават документи на рекорда на починалия |
| **Roles (Path B)** | Executor: оперира в скоупа, довършва контекст; Beneficiary: вижда само споделеното (преди активация → conversion CTA); Contributor: само scoped принос с одобрение |
| **AI Assistant** | дясната колона: контекстна емоционална подкрепа по loss type + фаза (§6.5.3) — затова step действията живеят НА реда, не в дясна rail |
| **Plans Shared With Me** | Path B входът за поканените |

---

## 9. Дизайн-мапинг (кой бранд патърн върху кой възел)

| Възел | Патърн |
|---|---|
| Директория: 3-те системи | **Brand Pillar карти** (готово) |
| Директория: hero | канонична карта + cloud тинт (готово) |
| Стъпка (вътрешна) | **Editorial split hero** (тинт на системата + снимка) + текст + директни action бутони + callout за успокоение |
| Статия | Editorial: label + серифно заглавие (*italic* акцент) + тяло 16/24 #888 + Related fixed bottom |
| Медитация/аудио | плътна тонирана player карта (Empathy „Feeling safe" референцията, в наши тонове) |
| Reassurance / бележки | **Callout карта** (пастел + бял медальон) |
| „Какво включва" блокове | **Feature-list карта** |
| Завършващи CTA | **CTA карта** (серифен headline + ✓ списък + черен pill + мека снимка) |
| Care Plan таб фон | акварелна **пътека към хоризонта** („the clear line through unclear times"), като дървото зад Family Tree |
| Целият обхват | канонични шрифтове/отстояния/компоненти; цветът само по смисъла на стълбовете; никакъв капслок; italic за акцент |

---

## 10. Отворени дупки (да не се забравят)

1. Article bodies, meditation/video асети — само заглавия/теми съществуват.
2. Legal матрицата няма статии (има instructions) · Practical+Legal са на BG → превод?
3. Action registry на стъпките (URL-и към институции) — няма източник още.
4. `pa-has-careplan` все още не се сетва никъде; Care Plan табът не е построен.
5. Hero състояния Paused/Executor/Beneficiary/Contributor — не са построени.
6. Guided Mode в кода е mood-picker, а PRD иска single-resource + Prev/Skip/Next.
7. Личната библиотека (Save на статии) — няма повърхност.
