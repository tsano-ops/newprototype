# Record Create Flow v1 — Family Record (2026-08-10)

**Статус:** Предложение за одобрение (Стъпка 2 от `FAMILY_RECORD_MASTER_PLAN_2026-08-10.md`).
**Канон:** `2.2_family_member_record_v2_FULL.md` (роли 2.2.3.1, engine 2.2.3.2, 10-те карти 2.2.4.3).
**Директива на Violetka (2026-08-10, дословно):** create флоуто е **ЕДНА ДЪЛГА ФОРМА, която се
отваря КАРТА ПО КАРТА в Overview** — след минималния create записът се отваря и потребителят
попълва Overview картите последователно, като всяка карта е стъпка от същия поток,
а не отделни разпилени модали.

**Твърди правила (от Master Plan):**
1. **НЯМА чернови** — нищо не се записва в `peopleStore` преди Save.
2. **НИКОГА запис без име** — системните placeholder-и носят служебно име по ролята („Child 1", „Unknown Parent").
3. **Gender е ЗАДЪЛЖИТЕЛЕН** — коренът на грешните role предложения.

---

## 1. Какво се чупи днес (одит на 4-те входни точки)

| # | Входна точка | Днешен път | Проблеми |
|---|---|---|---|
| 1 | Header / My Family „+ Add Family Member" | `fmAddModal` → chooser **Quick Add / Full Setup** (`_shared.js` ~30390) | Quick Add (`wireStep2`, ~30547): пише запис с `gender:''`, **без Layer 2 роля, без relationship edge** (`relationships:[]`), без engine pass, без persist (in-memory коментар „for now"). Full Setup (`openFmFullForm`, ~30598): **стуб в peopleStore ПРИ ОТВАРЯНЕ** + гигантска форма с всички секции наведнъж. |
| 2 | Card 3 (F&R) „Add X" (profile.html + record.html) | `paFRAddCreateNew` → `paFRAddRenderCreateNewPanel` (~11651) → `paFRAddSaveCreateNewCanonical` (~12028) | **Стуб при отваряне** (~11700 `peopleStore.push(stub)`): нарушава „няма чернови". Ако `paAutoSave` гръмне междувременно → безименен ghost запис в localStorage. Cancel разчита на `_isNew` метла. Формата е пълният contact form (emails/phones/socials/notes) в едно. |
| 3 | My Family directory → Add | Същият `fmAddModal` като #1 | Наследява всички проблеми на #1. |
| 4 | Family Tree „+" | `paTreeOpenAddForm` (family-tree.html ~1822) — „заема" F&R панела | Трети вариант на същата форма: временно пренаписва глобала `__paViewedPersonRealId`, пост-процесва DOM с `setTimeout` (`applyTreeFormLayout`), capture-phase click интерцепция за валидация, 150ms post-save hook (`applyTreeAddExtras`). Крехко, различно поведение от #2. |

**Извод:** 3 различни форми, 2 стуб-механизма, 1 път без никакъв edge. Gender никъде не е
задължителен. Никоя точка не води потребителя към попълване на записа след create.

---

## 2. Целевият модел — две фази, един поток

```
[Entry Point] ──context──▶ ФАЗА А: Quick Create ──Save──▶ ФАЗА Б: Guided Fill ──Done/Exit──▶ запис
                              (нищо в store)              (записът е валиден
                                                           след всяка карта)
```

### 2.1 ФАЗА А — Quick Create (мини форма)

Един лек модал/панел (каноничната popup подложка), **само идентичност + връзка**:

| Поле | Задължително | Бележки |
|---|---|---|
| First Name | ✱ | |
| Family Name | — (✱ за не-pet при Save на Фаза Б EI карта) | празно ⇒ наследява фамилията на котвата като предложение |
| **Gender** | ✱ | radio колона (canonical). Филтрира Layer 2 опциите. За Pet — скрито (species го замества) |
| Роля: Layer 1 | ✱ — **предизбрана от входната точка**, заключена когато контекстът я определя | `FR_TO_LSC_LAYER1` мапинг остава |
| Роля: Layer 2 (Specific Role) | ✱ | searchable picker, филтриран по gender + посока |
| Layer 3 dates | ✱ само където таблица 2.2.3.1 ги маркира с \* (Marriage / Adoption / Divorce / Joined Our Family) | рендерират се условно при избор на Layer 2 |
| DoB | — | 3 тригера + 1 лейбъл (canonical) |
| Life Status | — (default Living) | Deceased → DoD полета |
| Снимка | — | source-picker канон |

**Правило „няма чернови":** формата работи върху **plain JS обект в паметта на модала**
(`draft`), НЕ върху стуб в `peopleStore`. `buildContactEditFormHtml` се извиква с
`detachedDraft: true` — рендерира от обекта, не резолва по `data-person-id` от store.
Cancel/Esc/backdrop/reload = обектът умира, store е недокоснат, никаква метла.

**Save на Фаза А (двигателят — една транзакция, `paCreatePersonFromDraft(draft, ctx)`):**
1. Валидация (име, gender, роля, задължителни Layer 3 дати) — блокира със `showSystemPopup` bullets.
2. Създава записа в `peopleStore` (id `fr_YYYY…`), categories по контекст.
3. **Двупосочен ръб** anchor↔нов (тип + gendered specificRole през `paComputeInverseRel`, датите огледални на двата ръба).
4. **Tier A** engine pass (spouse↔spouse; внуче през потвърдени bio/adopted звена) — без питане.
5. **Tier B**: plausible връзки → `needsClarification` на ръба (кехлибарена точка + F&R ред; Confirm остава `paConfirmSuggested`).
6. Блокове: 2 биологични майки / 2 настоящи съпруги → каноничен popup Replace/Cancel — Save спира.
7. Child + котвата има spouse → spouse-aware capture (prompt „What is X's relationship to this child?" — Bio/Adoptive/Step; до отговор = needsClarification). Ако Other Parent е неизвестен → placeholder запис **със служебно име** „Unknown Parent" (никога безименен).
8. Persist (`paAutoSave` + localStorage) + пълната refresh верига (`paFrFullRefresh`) + cross-tab broadcast.
9. → влиза във Фаза Б.

### 2.2 ФАЗА Б — Guided Fill (картите една по една в Overview)

След Save записът **се отваря** (`record.html?id=NEW&guided=1`; ако входната точка е tree/directory —
навигация; ако е F&R карта — пак навигация, записът е новият дом на потока).

- Overview се зарежда в **guided режим**: тънка прогрес лента под Header Summary Card —
  „Setting up [Name] — стъпка k от N" + точки по карта (Glow Bar канонът за fill-а).
- Стъпките са картите-собственици на данни: **1 Essential Info → 2 Contact Info →
  3 Family & Relationships → 4 Medical → 5 Education → 6 Employment → 7 Beliefs/Hobbies**.
  Карти 8–10 (Roles & Access / Tasks / Shared With) са проекции — НЕ са стъпки; в края
  guided режимът предлага по един CTA („Assign a role", „Share this record") без форма.
  За Pet: стъпките са Pet-вариантите (без Education/Employment).
- Текущата карта се **разгъва автоматично в едит режим** (същите канонични card editors —
  нищо ново не се строи); останалите са collapsed. Essential Info идва предпопълнена от Фаза А.
- Всяка стъпка има **Save & Continue** и **Skip**. Save на карта = **незабавен запис в
  записа** (картата е SSoT — пише както винаги) + прогресът мърда + следващата карта се отваря.
  Skip = нищо не пише, следващата се отваря.
- **Няма „Finish"-зависимост:** записът е пълноценен от края на Фаза А. Guided е удобство,
  не gate. „Done" на последната стъпка просто сваля guided режима.
- Спазва `card_internal_scroll_hazard`: никакъв scrollIntoView в анимирана карта — скрол
  на страницата към card wrapper-а след края на transition-а.

### 2.3 Затваряне по средата

| Кога | Какво става | Къде се вижда „довърши" |
|---|---|---|
| Фаза А (Cancel/Esc/reload) | **Нищо.** Draft обектът умира, store недокоснат. Няма метла, няма ghost. | никъде — нищо не е създадено |
| Фаза Б (навигация навън, Х на прогрес лентата, reload) | Записът е валиден с всичко записано дотук. Guided режимът пада. | 1) Чип **„Continue setup"** в Header Summary Card на записа (виж по-долу) 2) Same чип на Linked Summary картата в F&R / directory 3) Dashboard „What's missing" ред (съществуващият механизъм) |

**Без съхранено guided-състояние.** „Кои карти остават" се смята **динамично** от празнотата
на картите (както completeness навсякъде другаде) — не пазим стъпков курсор. „Continue setup"
чипът се показва докато поне една от карти 1–7 е празна и записът е на < 30 дни (после
остава само dashboard-каналът, за да не виси вечно). Клик на чипа = отваря записа в guided
режим от първата празна карта.

### 2.4 Входните точки → един поток (context обект)

Всички викат **`paOpenQuickCreate(ctx)`** с:

```js
ctx = {
  anchorId,        // котвата — на чий запис се закача ръбът
  presetLayer1,    // от контекста ('Children', 'Parents', …) или null
  presetLayer2,    // само когато еднозначно (напр. tree "Add Father" → 'Biological Father' предложен, не заключен)
  lockLayer1,      // true когато бутонът вече е избрал групата
  origin           // 'header' | 'fr-card' | 'directory' | 'tree' — само за връщане след Фаза Б
}
```

| Входна точка | anchorId | presetLayer1 | lockLayer1 |
|---|---|---|---|
| Header „Add Family Member" | гледащият (viewer identity, обикн. 'sj') | null — потребителят избира | false |
| Card 3 (F&R) „Add X" | записът, чиято F&R карта е (котва-правилото: картата = записът) | от `FR_TYPE_META[type]` | true |
| My Family → Add | гледащият | null | false |
| Tree „+" слот | tree anchor-ът на слота | от `ACTION_TO_TYPE[action]` | true |
| (фаза 2) Onboarding placeholders / AI | по предложението | по предложението | true |

**Пенсионира се:** Quick Add / Full Setup chooser-ът (`fm-addmodal-step1`). Едно флоу за всички —
Quick Create Е бързото добавяне; Guided Fill Е пълният setup. Пенсионира се и жонглирането с
`__paViewedPersonRealId` в tree-модала: котвата пътува в `ctx.anchorId`, не в глобал.

---

## 3. State диаграма

```
                 ┌──────────────────────────────────────────────────┐
                 │                IDLE (store чист)                 │
                 └──────┬───────────────────────────────────────────┘
   paOpenQuickCreate(ctx)│                              ▲
                        ▼                               │ Cancel / Esc / reload
                 ┌──────────────┐                       │ (draft умира, store недокоснат)
                 │ PHASE_A_DRAFT│───────────────────────┘
                 │ (draft в RAM)│
                 └──────┬───────┘
              Save (валиден)│──── валидация fail ──▶ остава в PHASE_A_DRAFT (popup bullets)
                        ▼    │─── конфликт (2 съпруги) ─▶ Replace/Cancel popup ─▶ PHASE_A_DRAFT
                 ┌────────────────────────────┐
                 │ COMMIT (една транзакция)   │ запис + ръбове + Tier A/B + persist + refresh
                 └──────┬─────────────────────┘
                        ▼
                 ┌──────────────┐  Save&Continue / Skip (цикъл по карти 1–7)
                 │ PHASE_B_CARD │◀─────────────┐
                 │   (k of N)   │──────────────┘
                 └──────┬───────┘
        Done / Exit / reload│      ← на ВСЯКА точка тук записът е валиден
                        ▼
                 ┌──────────────────────────────────────────┐
                 │ RECORD (нормален режим)                  │
                 │ + „Continue setup" чип докато има празни │
                 │   карти (динамично, без пазен курсор)    │
                 └──────────────────────────────────────────┘
```

---

## 4. Рефактор — кое се пенсионира, кое остава

### Пенсионират се
| Какво | Къде | Защо |
|---|---|---|
| **Стуб-при-отваряне** (`peopleStore.push(stub)` при render) | `paFRAddRenderCreateNewPanel` (~11685), `openFmFullForm` (~30624), `openCreateContactFlow` (~21302) | нарушава „няма чернови"; ghost риск при paAutoSave |
| `_isNew` метлите (cancel sweep) | `cancelModal` (family-tree ~2600), `saveContactEdit` CREATE клонове | ненужни без стуб |
| Quick Add стъпката на `fmAddModal` (`wireStep2` save, ~30547) | `_shared.js` | пише запис без gender/роля/ръб/persist |
| Quick/Full chooser (`fm-addmodal-step1`) | `_shared.js` ~30396 | замества се от единния поток |
| `paFRAddSaveCreateNew` (legacy, ~12300) | `_shared.js` | отдавна маркиран legacy |
| `__paViewedPersonRealId` save/restore жонглиране + `applyTreeFormLayout` DOM пост-процес + capture-phase валидация + 150ms `applyTreeAddExtras` hook | family-tree.html ~1817–2700 | котвата идва в `ctx`; tree-специфики (Other Parent, maiden/married) стават опции на Quick Create формата, не DOM хакове |
| Гигантската „всичко наведнъж" форма като create UI (emails/phones/socials/notes в create) | `paFRAddRenderCreateNewPanel` / `openFmFullForm` | тези полета са Фаза Б, карта Contact Info |

### Остават (гръбнакът)
| Какво | Роля в новия поток |
|---|---|
| `buildContactEditFormHtml` | източник на каноничните атоми; добавя `detachedDraft` опция; Quick Create ползва subset-а идентичност+роля |
| `saveContactEdit` | разцепва се: `paReadPersonForm(form) → fields` (чисто четене+валидация) + `paCommitPerson(fields)` (запис). Edit режимът на картите продължава да го ползва |
| `paComputeInverseRel`, `paNormalizeRelType`, `paFRRoleToType` | обратният ръб |
| `paRelationshipEngine` (Tier A/B), `paConfirmSuggested` | стъпки 4–5 на COMMIT + Confirm UX |
| `paInjectFamilyMembersIntoFRCard`, `paRenderFamilyRelationships`, `renderFamilyDirectory/Tree`, analytics, `paSyncPersonAvatars` | refresh веригата — консолидира се в **една** `paFrFullRefresh()` (днес copy-paste-ната в 3 save пътя) |
| `showSystemPopup`, `#unsavedOverlay` | валидационни/конфликтни попъпи; unsaved guard на Фаза А |
| Каноничните card editors на 10-те Overview карти | стават стъпките на Фаза Б без промяна по същество (само guided wrapper) |

### Нови функции (малки)
`paOpenQuickCreate(ctx)` · `paCreatePersonFromDraft(draft, ctx)` (COMMIT транзакцията) ·
`paGuidedFillStart(personId, fromCard?)` · `paGuidedFillNext()` · `paRecordSetupRemaining(personId)`
(динамичният „кои карти са празни" калкулатор — ползва се от чипа и от dashboard).

---

## 5. Acceptance критерии

1. **A1 — Няма чернови:** отваряне на Quick Create от която и да е входна точка + Cancel/Esc/reload ⇒ `peopleStore` (RAM и localStorage) е байт-идентичен с преди. Никакви `_isNew` записи никога не се появяват в store.
2. **A2 — Gender gate:** Save на Фаза А без gender ⇒ блокиращ popup, нищо не е записано. (Изключение: Pet.)
3. **A3 — Никога без име:** Save без First Name ⇒ блок. „Unknown"-родител placeholder-ът се създава със служебно име („Unknown Parent"), никога празно.
4. **A4 — Един двигател:** и 4-те входни точки минават през `paCreatePersonFromDraft`; резултатният запис + двата ръба са идентични при еднакви входове, независимо от входната точка.
5. **A5 — Двупосочност + Layer 3:** след Save ръбът съществува и от двете страни с еднакви дати; задължителните дати по 2.2.3.1 (Marriage/Adoption/Divorce/Joined Our Family) се изискват при съответната Layer 2 роля.
6. **A6 — Tier A/B:** добавен Husband към Sarah ⇒ Sarah автоматично Wife на неговия запис (без питане); добавено дете при наличен spouse ⇒ prompt, до отговор `needsClarification` + кехлибарена точка.
7. **A7 — Конфликт:** втора „настояща съпруга" ⇒ Replace/Cancel popup, Save не минава без избор.
8. **A8 — Guided последователност:** след Save записът се отваря в Overview с прогрес индикатор; картите се отварят 1→7 последователно; Skip прескача без запис; Save на карта пише незабавно и се вижда след reload.
9. **A9 — Изход по средата на Фаза Б:** навигация навън след стъпка 2 ⇒ записът валиден, „Continue setup" чип на header-а и на Linked картата; клик ⇒ guided от първата празна карта.
10. **A10 — Видимост навсякъде (одит 2.4 от Master Plan):** новият запис се появява в F&R картата на котвата, собствения си `record.html?id=`, My Family, дървото, Find a Person, статистиките, Print.
11. **A11 — Котва-правилото:** ролите на новия запис се показват спрямо котвата на всяка повърхност (`paRoleLabel`); производни роли не се съхраняват.

## 6. Playwright тестове (добавят се в `_tests/`, гонят се с `npm run test:proto`)

| Тест файл | Покрива |
|---|---|
| `test-create-phase-a.js` | A1 (open+cancel от 4-те точки, store snapshot diff) · A2 · A3 · A5 (задължителна Marriage Date за Husband) · A7 |
| `test-create-engine.js` | A4 (същият вход през header vs tree ⇒ дълбоко равни записи/ръбове) · A6 (Tier A spouse; Tier B child prompt + `needsClarification` флаг) |
| `test-create-phase-b.js` | A8 (прогрес, Skip, Save на Contact Info + reload проверка) · A9 (exit ⇒ чип; чип ⇒ guided от първата празна) |
| `test-fr-card.js` (разширява се) | A10 — след create през ВСЯКА входна точка: F&R ред, directory ред, tree карта, Find-a-Person hit, `#fr-num-children` брояч |
| `test-tree.js` (разширява се) | Tree „+" вход: preset роля, Other Parent задължителен за child, „Unknown Parent" placeholder име |

Хелпър в `harness.js`: `snapshotPeopleStore(page)` / `expectStoreUnchanged(page, snap)` — за A1.

---

## 7. Ред на изпълнение (предложение)

1. `paReadPersonForm` / `paCommitPerson` разцепване + `detachedDraft` опция (без промяна в поведение на edit).
2. Quick Create формата + `paCreatePersonFromDraft` + пренасочване на входна точка #2 (F&R) — тя е най-каноничната днес.
3. Пренасочване на #1/#3 (пенсиониране на chooser + wireStep2) и #4 (tree) към `paOpenQuickCreate`.
4. Guided Fill (Фаза Б) + „Continue setup" чип.
5. Метлата: изтриване на пенсионираните пътища + тестовете от §6.

Всяка стъпка: демонстрация + зелен `npm run test:proto` + отметка в Master Plan (правилото на работа от него).
