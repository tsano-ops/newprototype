# Family Record — Master Plan (2026-08-10)

**Цел:** да поправим и завършим цялата Family система структурирано — стъпка по стъпка,
така че всичко да е логично, свързано и работещо. Никакви нови изобретения: канонът е
`docs/spec/2.2_family_member_record_v2_FULL.md` + LOCKED патърните. Този документ е
работният план и чеклистът на напредъка.

**Правило на работа:** всяка стъпка завършва с (а) демонстрация в прегледа, (б) зелен
`npm run test:proto`, (в) отметка тук. Не почваме следваща стъпка преди одобрение.

---

## СТЪПКА 1 — Анатомия на едно Family Record (уточняване + одит)

Дефинираме еднозначно как изглежда ЕДИН запис на член от семейството — всяка карта,
всеки елемент, какво прави. После одитираме текущия `record.html?id=` срещу дефиницията.

### 1.1 Каноничната анатомия (по спек 2.2.4)

**Табове:** Overview · Document Entries · Album · Life Story · Memorial (само Deceased).

**Header Summary Card** (върхът на записа): Back · Avatar + Life-status точка · Пълно име ·
Breadcrumb (категория) · Specific Role (Layer 2, СПРЯМО гледащия) · Relationship timeline
ред · DoB + Age (Minor/Adult) · DoD (ако е починал) · Role in Your Plan (от Card 8) ·
Shared-With аватари (от Card 10) · Черен action bar (Favorite / Share / Archive / Delete —
канон `action_bar_icon_canonical`).

**10-те Overview карти** (всяка = Single Source of Truth за своите полета):
| # | Карта | Ключови елементи |
|---|---|---|
| 1 | Essential Info | име, gender, DoB, life status, снимка, роля Layer 1+2+3 dates |
| 2 | Contact Info | телефони, имейли, адреси |
| 3 | Family & Relationships | групи по Layer 1, NC-точки, връзки към други записи |
| 4 | Medical Info | записи + алергии |
| 5 | Education | записи |
| 6 | Employment & Affiliations | записи |
| 7 | Beliefs, Hobbies & Interests | записи |
| 8 | Roles & Access | проекция от PA.assignments (не пише данни) |
| 9 | Tasks & Reminders | проекция (Card IX канон) |
| 10 | Shared With | проекция от share модела |

**4-те Summary-проекции на записа:** Header Card (в записа) · Linked Summary Card
(навсякъде из платформата) · Extended Linked (разгъва Contact Info) · Compact Linked
(дървото). Правило: проекциите НИКОГА не притежават данни; Layer 2 винаги видимата истина;
една и съща истина навсякъде.

### 1.2 Работа в тази стъпка
1. Одит на `record.html` за person-запис: кои карти ги има, кои липсват, кои елементи
   се разминават със спека (таблица „има / няма / грешно“).
2. Одит на четирите проекции: къде Linked/Extended/Compact реално се използват и дали
   са еднакви (F&R карта, дърво, directory, Shared-With, dashboard).
3. Списък разминавания → решаваме заедно кое поправяме, после fix + тест.

**Изход:** одобрена анатомия (тук, отметната) + запис на Emma/John, който я покрива 1:1.

### 1.3 Статус (2026-08-10)
- ☑ Одит направен: 10-те карти, табовете, header елементите — налични; Memorial gate ✅.
- ☑ **КОТВА-ПРАВИЛОТО (одобрено):** всяка повърхност има котва; всички роли се смятат
  спрямо нея. Header = гледащият · F&R карта = записът (с притежателен префикс
  „Your X" / „Sofia's X" през `paRoleLabel`) · дърво = anchor · directory/pickers/
  Find-a-Person = гледащият. Производни роли НИКОГА не се съхраняват.
  Приложено: record.html (header + F&R builder), _shared.js (инжектор),
  familyFindPerson.js, task-пикъра (profile.html), other-parent пикъра (family-tree.html).
- ☑ „It's You" = бадж до името (`.fr-you-badge`), ролята остава видима.
- ☑ Minor маркер (`.profile-meta-minor`) при Age < 18.
- ☑ Група Grandchildren добавена в profile.html F&R (инжекторът нямаше къде да сложи внуче).
- ☐ Точка 6 от одита: действията на Linked картата (Open/Share/Remove/Delete vs
  спека Update Relationship / Update Life Status / Add Family) — чака решение.

---

## СТЪПКА 2 — Създаване на Family Record (форми + процеси)

### 2.1 Входни точки (всичките водят до ЕДНА канонична форма)
1. Header „Add Family Member" (top-level бутон)
2. Card 3 (F&R) на всеки запис → „Add X" по група
3. My Family directory → Add
4. Family Tree → „+" слотове (Add Father / Add Child…) — **днес НЕ е канонична форма → задача #22**
5. Onboarding placeholders / AI-предложения (фаза 2 на прототипа)

### 2.2 Каноничната форма (`buildContactEditFormHtml` + ANEF шаблона)
Полета: First / Family name · **Gender (ЗАДЪЛЖИТЕЛНО — коренът на грешните предложения)** ·
DoB (3 тригера + 1 лейбъл) · Layer 1 група (предизбрана от входната точка) · Layer 2 роля
(searchable picker, филтриран по пол+посока) · Layer 3 дати според ролята (Marriage/
Adoption/Divorce/Joined-Our-Family — таблицата в 2.2.3.1) · снимка (source-picker канон).
Правила: червена звездичка, radio=колона, #unsavedOverlay, XD мерки преди показване.

### 2.3 Какво прави системата при Save (двигателят)
1. Създава запис + **двупосочна връзка** (A→B и B→A, датите огледални на двата ръба).
2. **Tier A** (сигурност, без питане): spouse↔spouse; внуче през потвърдени bio/adopted
   child-звена (step/foster по веригата → НЕ пише ръб — ролята се смята релационно).
3. **Tier B** (въпрос): engine-връзки за user-created записи → `needsClarification`
   на ръба; кехлибарена точка на линията + ред в F&R картата; Confirm → маха флага,
   предлага Layer 3 дати (задача #25).
4. Блокове: 2 биологични майки / 2 настоящи съпруги → каноничен popup Replace/Cancel.
5. Sanity: Plan Owner защитен, junk имена, gender-невъзможни роли се самолекуват.

### 2.4 Къде се вижда новият запис (следи за одит след всеки Save)
F&R картата на автора · неговият собствен запис (`record.html?id=`) · My Family directory ·
Family Tree · глобалният Find a Person · статистиките (#fr-num-children и др.) ·
Print документът. Тестът `test-fr-card.js` покрива това — разширяваме го за всяка
нова входна точка.

**Изход:** всичките 4 живи входни точки → една форма, един двигател, един резултат.
Включва довършване на #22 (Tree modal) и #24 (Card III leftovers, вкл. Gender полето).

---

## СТЪПКА 3 — Показване на връзките

### 3.1 Три независими канала (никога не се смесват)
1. **Стил на линията = вид връзка** (генограма McGoldrick–Gerson): solid=bio,
   dashed=adopted, dotted=foster, none=step/in-law; развод = solid + ЦЦ малки черти;
   цветът НИКОГА не носи семантика.
2. **Кехлибарена точка = несигурност** (само needsClarification, само engine-връзки).
3. **Картата = човекът** (Compact Linked Summary: снимка, име, Layer 2 роля спрямо
   котвата, дата+възраст).

### 3.2 Ролите винаги спрямо котвата (перспектива)
`roleForCard` резолюция: директен ръб → ancestor/descendant обходка (носи step/adopted/
foster модификатора по веригата — фиксът от 2026-08-10) → sibling по общи родители →
in-law през съпруга → чак тогава roleLayer2. Производните роли НЕ се съхраняват.
Братя/сестри се четат през родителската греда — без директни линии (стандартът).

### 3.3 Оставащи задачи в този блок
- #27 Внуци на канваса: descendants[1] ред + работещ GEN контрол (Sofia на дървото на
  Sarah и John).
- #26 Ex-линия: пълно протежение + bypass дъга под реда.
- #25 Confirm → предложи Layer 3 дати.
- #23 Навигация: Find-a-person двойни действия, ⋯ към записа, paGoBack, глобален търсач.

**Изход:** едно дърво, което юрист и терапевт могат да прочетат без легенда — и легенда,
която потвърждава прочита.

---

## Ред на изпълнение
1 → 2 → 3. Вътре във всяка стъпка: одит → разминавания на маса → одобрение → fix →
тест → демонстрация. Този файл се обновява с ☑ след всяка одобрена подстъпка.

## Свързани канони
`2.2_family_member_record_v2_FULL.md` · `FAMILY_SEGMENT_DEV_SPEC_v1.md` ·
`PERSON_RECORDS_BUILD_PLAN.md` · памети: card_pattern, entry_creation_form_card,
fr_add_canonical_locked, ftree_complete_system_locked, role_access_model.
